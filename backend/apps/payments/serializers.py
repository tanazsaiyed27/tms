from rest_framework import serializers

from .models import Payment


class PaymentInitiateSerializer(serializers.Serializer):
    booking_id = serializers.IntegerField(min_value=1)
    provider = serializers.ChoiceField(choices=Payment.Provider.choices, default=Payment.Provider.STRIPE)
    gateway_payment_intent_id = serializers.CharField(
        max_length=150,
        required=False,
        allow_blank=True,
        default="",
    )


class PaymentSerializer(serializers.ModelSerializer):
    booking_reference = serializers.CharField(source="booking.reference_code", read_only=True)
    booking_status = serializers.CharField(source="booking.status", read_only=True)

    class Meta:
        model = Payment
        fields = (
            "id",
            "transaction_id",
            "booking",
            "booking_reference",
            "booking_status",
            "provider",
            "gateway_payment_intent_id",
            "gateway_charge_id",
            "amount",
            "currency",
            "status",
            "failure_reason",
            "paid_at",
            "created_at",
        )
        read_only_fields = fields


class PaymentWebhookSerializer(serializers.Serializer):
    event_type = serializers.ChoiceField(choices=["payment.succeeded", "payment.failed"])
    gateway_payment_intent_id = serializers.CharField(max_length=150)
    gateway_charge_id = serializers.CharField(max_length=150, required=False, allow_blank=True, default="")
    failure_reason = serializers.CharField(required=False, allow_blank=True, default="")