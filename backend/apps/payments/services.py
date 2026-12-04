from decimal import Decimal

from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils import timezone

from apps.bookings.models import Booking
from apps.bookings.services import confirm_booking
from .models import Payment, Refund


@transaction.atomic
def initiate_payment(
    *,
    booking_id: int,
    provider: str = Payment.Provider.STRIPE,
    gateway_payment_intent_id: str = "",
) -> Payment:
    """
    Creates an INITIATED Payment for an active PENDING booking.
    Reuses an existing INITIATED payment for the same booking and provider if one already exists.
    """
    booking = Booking.objects.select_for_update().filter(pk=booking_id).first()
    if booking is None:
        raise ValidationError("Booking not found.")

    if booking.status != Booking.Status.PENDING:
        raise ValidationError(
            f"Payments can only be initiated for PENDING bookings (current: {booking.status})."
        )

    if booking.expires_at and booking.expires_at <= timezone.now():
        raise ValidationError("Booking payment window has expired.")

    existing = (
        Payment.objects.filter(
            booking=booking,
            provider=provider,
            status=Payment.Status.INITIATED,
        )
        .order_by("-created_at")
        .first()
    )
    if existing:
        if gateway_payment_intent_id and not existing.gateway_payment_intent_id:
            existing.gateway_payment_intent_id = gateway_payment_intent_id
            existing.save(update_fields=["gateway_payment_intent_id", "updated_at"])
        return existing

    return Payment.objects.create(
        booking=booking,
        provider=provider,
        gateway_payment_intent_id=gateway_payment_intent_id,
        amount=booking.total_amount,
        currency=booking.currency,
        status=Payment.Status.INITIATED,
    )


@transaction.atomic
def handle_payment_webhook(
    *,
    event_type: str,
    gateway_payment_intent_id: str,
    gateway_charge_id: str = "",
    failure_reason: str = "",
) -> Payment:
    """
    Idempotently processes normalized payment gateway webhook events:
      - 'payment.succeeded'
      - 'payment.failed'
    """
    if not gateway_payment_intent_id:
        raise ValidationError("Missing gateway_payment_intent_id in webhook payload.")

    payment = (
        Payment.objects.select_for_update()
        .select_related("booking")
        .filter(gateway_payment_intent_id=gateway_payment_intent_id)
        .first()
    )
    if payment is None:
        raise ValidationError(
            f"No payment found for intent '{gateway_payment_intent_id}'."
        )

    if event_type == "payment.succeeded":
        # Idempotent guard: already succeeded or refunded/partially refunded
        if payment.status in (
            Payment.Status.SUCCEEDED,
            Payment.Status.REFUNDED,
            Payment.Status.PARTIALLY_REFUNDED,
        ):
            confirm_booking(payment.booking_id)
            return payment

        now = timezone.now()
        payment.status = Payment.Status.SUCCEEDED
        payment.paid_at = payment.paid_at or now
        payment.failure_reason = ""
        if gateway_charge_id:
            payment.gateway_charge_id = gateway_charge_id
        payment.save(
            update_fields=["status", "paid_at", "failure_reason", "gateway_charge_id", "updated_at"]
        )

        confirm_booking(payment.booking_id)
        return payment

    if event_type == "payment.failed":
        # Do not overwrite an already succeeded/refunded payment with a late failure event
        if payment.status in (
            Payment.Status.SUCCEEDED,
            Payment.Status.REFUNDED,
            Payment.Status.PARTIALLY_REFUNDED,
        ):
            return payment

        payment.status = Payment.Status.FAILED
        payment.failure_reason = failure_reason or "Payment failed at gateway."
        payment.save(update_fields=["status", "failure_reason", "updated_at"])
        return payment

    raise ValidationError(f"Unsupported payment webhook event type: '{event_type}'.")


@transaction.atomic
def create_refund(
    *,
    payment_id: int,
    amount: Decimal,
    reason: str = "",
    gateway_refund_id: str = "",
    mark_processed: bool = False,
) -> Refund:
    """
    Creates a Refund against a SUCCEEDED or PARTIALLY_REFUNDED payment, enforcing that
    total refunded amounts never exceed the original payment amount.
    """
    if amount <= Decimal("0.00"):
        raise ValidationError("Refund amount must be greater than zero.")

    payment = Payment.objects.select_for_update().filter(pk=payment_id).first()
    if payment is None:
        raise ValidationError("Payment not found.")

    if payment.status not in (
        Payment.Status.SUCCEEDED,
        Payment.Status.PARTIALLY_REFUNDED,
    ):
        raise ValidationError(
            f"Cannot refund a payment in '{payment.status}' status."
        )

    existing_refunded = sum(
        (
            r.amount
            for r in payment.refunds.filter(status__in=[Refund.Status.PENDING, Refund.Status.PROCESSED])
        ),
        Decimal("0.00"),
    )

    if existing_refunded + amount > payment.amount:
        remaining = payment.amount - existing_refunded
        raise ValidationError(
            f"Refund exceeds refundable balance ({remaining} {payment.currency} remaining)."
        )

    status = Refund.Status.PROCESSED if mark_processed else Refund.Status.PENDING
    processed_at = timezone.now() if mark_processed else None

    refund = Refund.objects.create(
        payment=payment,
        amount=amount,
        reason=reason,
        gateway_refund_id=gateway_refund_id,
        status=status,
        processed_at=processed_at,
    )

    if mark_processed:
        total_processed = sum(
            (r.amount for r in payment.refunds.filter(status=Refund.Status.PROCESSED)),
            Decimal("0.00"),
        )
        payment.status = (
            Payment.Status.REFUNDED
            if total_processed >= payment.amount
            else Payment.Status.PARTIALLY_REFUNDED
        )
        payment.save(update_fields=["status", "updated_at"])

    return refund