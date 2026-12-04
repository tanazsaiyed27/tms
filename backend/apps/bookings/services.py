from datetime import timedelta
from decimal import Decimal, ROUND_HALF_UP

from django.core.exceptions import ValidationError
from django.db import transaction
from django.db.models import F
from django.utils import timezone

from apps.packages.models import PackageDeparture
from .models import Booking, BookingPassenger

DEFAULT_HOLD_MINUTES = 15
DEFAULT_TAX_RATE = Decimal("0.05")  # 5% example tax rate; move to settings if needed


def _quantize_money(amount: Decimal) -> Decimal:
    return amount.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def calculate_booking_totals(
    *,
    unit_price: Decimal,
    adults_count: int,
    children_count: int,
    child_discount_rate: Decimal = Decimal("0.20"),
    tax_rate: Decimal = DEFAULT_TAX_RATE,
) -> tuple[Decimal, Decimal, Decimal]:
    """
    Returns (tax_amount, discount_amount, total_amount) for a booking.
    Children receive a configurable discount off unit_price; tax applies to discounted subtotal.
    """
    adults = Decimal(adults_count)
    children = Decimal(children_count)

    adult_subtotal = unit_price * adults
    child_unit_price = unit_price * (Decimal("1.00") - child_discount_rate)
    child_subtotal = child_unit_price * children

    gross_amount = adult_subtotal + child_subtotal
    discount_amount = _quantize_money(gross_amount - (adult_subtotal + child_subtotal))
    subtotal = _quantize_money(adult_subtotal + child_subtotal)
    tax_amount = _quantize_money(subtotal * tax_rate)
    total_amount = _quantize_money(subtotal + tax_amount)

    return tax_amount, discount_amount, total_amount


@transaction.atomic
def create_booking(
    *,
    traveler,
    departure_id: int,
    adults_count: int = 1,
    children_count: int = 0,
    passengers: list[dict] | None = None,
    special_requests: str = "",
    hold_minutes: int = DEFAULT_HOLD_MINUTES,
) -> Booking:
    """
    Atomically locks a PackageDeparture row, verifies slot availability and departure status,
    reserves slots, snapshots pricing, and creates the Booking + BookingPassenger records.
    """
    slots_needed = adults_count + children_count
    if slots_needed <= 0:
        raise ValidationError("At least one adult or child traveler is required.")

    departure = (
        PackageDeparture.objects.select_for_update()
        .select_related("package")
        .filter(pk=departure_id)
        .first()
    )
    if departure is None:
        raise ValidationError("Selected departure does not exist.")

    if not departure.is_open or departure.package.status != "PUBLISHED":
        raise ValidationError("This departure is not open for bookings.")

    if departure.start_date <= timezone.localdate():
        raise ValidationError("Cannot book a departure that has already started or passed.")

    if departure.available_slots < slots_needed:
        raise ValidationError(
            f"Only {departure.available_slots} slot(s) available; {slots_needed} requested."
        )

    PackageDeparture.objects.filter(pk=departure.pk).update(
        booked_slots=F("booked_slots") + slots_needed
    )

    unit_price = _quantize_money(Decimal(departure.effective_price))
    tax_amount, discount_amount, total_amount = calculate_booking_totals(
        unit_price=unit_price,
        adults_count=adults_count,
        children_count=children_count,
    )

    now = timezone.now()
    expires_at = now + timedelta(minutes=hold_minutes) if hold_minutes > 0 else None

    booking = Booking.objects.create(
        traveler=traveler,
        departure=departure,
        adults_count=adults_count,
        children_count=children_count,
        unit_price=unit_price,
        tax_amount=tax_amount,
        discount_amount=discount_amount,
        total_amount=total_amount,
        currency=departure.package.currency,
        status=Booking.Status.PENDING,
        expires_at=expires_at,
        special_requests=special_requests,
    )

    if passengers:
        passenger_objs = [
            BookingPassenger(
                booking=booking,
                full_name=p["full_name"],
                age=p.get("age"),
                passport_number=p.get("passport_number", ""),
                is_lead_traveler=bool(p.get("is_lead_traveler", idx == 0)),
            )
            for idx, p in enumerate(passengers)
        ]
        BookingPassenger.objects.bulk_create(passenger_objs)

    return booking


@transaction.atomic
def release_booking_slots(booking: Booking) -> None:
    """
    Releases reserved slots back to PackageDeparture safely without going below zero.
    """
    departure = (
        PackageDeparture.objects.select_for_update()
        .filter(pk=booking.departure_id)
        .first()
    )
    if departure is None:
        return

    slots_to_release = min(booking.total_travelers, departure.booked_slots)
    if slots_to_release > 0:
        PackageDeparture.objects.filter(pk=departure.pk).update(
            booked_slots=F("booked_slots") - slots_to_release
        )


@transaction.atomic
def confirm_booking(booking_id: int) -> Booking:
    """
    Transitions a PENDING booking to CONFIRMED and clears its hold expiration timestamp.
    """
    booking = Booking.objects.select_for_update().filter(pk=booking_id).first()
    if booking is None:
        raise ValidationError("Booking not found.")

    if booking.status == Booking.Status.CONFIRMED:
        return booking

    if booking.status not in (Booking.Status.PENDING, Booking.Status.EXPIRED):
        raise ValidationError(f"Cannot confirm a booking in '{booking.status}' status.")

    # If it had expired, re-lock departure and ensure slots are still available
    if booking.status == Booking.Status.EXPIRED:
        departure = (
            PackageDeparture.objects.select_for_update()
            .filter(pk=booking.departure_id)
            .first()
        )
        if departure is None or departure.available_slots < booking.total_travelers:
            raise ValidationError("Slots are no longer available to re-confirm this expired booking.")
        PackageDeparture.objects.filter(pk=departure.pk).update(
            booked_slots=F("booked_slots") + booking.total_travelers
        )

    booking.status = Booking.Status.CONFIRMED
    booking.expires_at = None
    booking.save(update_fields=["status", "expires_at", "updated_at"])
    return booking


@transaction.atomic
def cancel_booking(booking_id: int, *, actor=None) -> Booking:
    """
    Cancels a PENDING or CONFIRMED booking and releases its reserved departure slots.
    """
    booking = Booking.objects.select_for_update().filter(pk=booking_id).first()
    if booking is None:
        raise ValidationError("Booking not found.")

    if booking.status == Booking.Status.CANCELLED:
        return booking

    if booking.status == Booking.Status.COMPLETED:
        raise ValidationError("Completed bookings cannot be cancelled.")

    if booking.status in (Booking.Status.PENDING, Booking.Status.CONFIRMED):
        release_booking_slots(booking)

    booking.status = Booking.Status.CANCELLED
    booking.expires_at = None
    booking.save(update_fields=["status", "expires_at", "updated_at"])
    return booking


def expire_overdue_bookings() -> int:
    """
    Finds PENDING bookings past expires_at and transitions them to EXPIRED while releasing slots.
    Intended to be called periodically by a Celery beat task.
    """
    now = timezone.now()
    overdue_ids = list(
        Booking.objects.filter(
            status=Booking.Status.PENDING,
            expires_at__isnull=False,
            expires_at__lte=now,
        ).values_list("id", flat=True)
    )

    expired_count = 0
    for booking_id in overdue_ids:
        with transaction.atomic():
            booking = Booking.objects.select_for_update().filter(pk=booking_id).first()
            if booking is None or booking.status != Booking.Status.PENDING:
                continue
            if booking.expires_at and booking.expires_at <= timezone.now():
                release_booking_slots(booking)
                booking.status = Booking.Status.EXPIRED
                booking.save(update_fields=["status", "updated_at"])
                expired_count += 1

    return expired_count