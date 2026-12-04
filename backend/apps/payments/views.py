from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import status
from rest_framework.exceptions import ValidationError as DRFValidationError
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Payment
from .serializers import (
    PaymentInitiateSerializer,
    PaymentSerializer,
    PaymentWebhookSerializer,
)
from .services import handle_payment_webhook, initiate_payment


class PaymentInitiateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = PaymentInitiateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        # Ensure the booking belongs to the authenticated user (unless staff/admin)
        payment_booking_filter = {"pk": data["booking_id"]}
        if not (request.user.is_staff or getattr(request.user, "role", None) == "ADMIN"):
            payment_booking_filter["traveler"] = request.user

        from apps.bookings.models import Booking

        if not Booking.objects.filter(**payment_booking_filter).exists():
            return Response({"detail": "Booking not found."}, status=status.HTTP_404_NOT_FOUND)

        try:
            payment = initiate_payment(
                booking_id=data["booking_id"],
                provider=data["provider"],
                gateway_payment_intent_id=data["gateway_payment_intent_id"],
            )
        except DjangoValidationError as exc:
            raise DRFValidationError(exc.messages)

        return Response(PaymentSerializer(payment).data, status=status.HTTP_201_CREATED)


class PaymentDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, transaction_id):
        qs = Payment.objects.select_related("booking").filter(transaction_id=transaction_id)
        if not (request.user.is_staff or getattr(request.user, "role", None) == "ADMIN"):
            qs = qs.filter(booking__traveler=request.user)

        payment = qs.first()
        if payment is None:
            return Response({"detail": "Payment not found."}, status=status.HTTP_404_NOT_FOUND)

        return Response(PaymentSerializer(payment).data, status=status.HTTP_200_OK)


class PaymentWebhookView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = PaymentWebhookSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        try:
            payment = handle_payment_webhook(
                event_type=data["event_type"],
                gateway_payment_intent_id=data["gateway_payment_intent_id"],
                gateway_charge_id=data["gateway_charge_id"],
                failure_reason=data["failure_reason"],
            )
        except DjangoValidationError as exc:
            raise DRFValidationError(exc.messages)

        return Response(
            {
                "received": True,
                "transaction_id": str(payment.transaction_id),
                "payment_status": payment.status,
                "booking_status": payment.booking.status,
            },
            status=status.HTTP_200_OK,
        )