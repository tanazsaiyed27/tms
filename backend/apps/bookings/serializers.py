from rest_framework import serializers

from .models import Booking, BookingPassenger


class BookingPassengerInputSerializer(serializers.Serializer):
    full_name = serializers.CharField(max_length=150)
    age = serializers.IntegerField(min_value=0, max_value=120, required=False, allow_null=True)
    passport_number = serializers.CharField(max_length=40, required=False, allow_blank=True, default="")
    is_lead_traveler = serializers.BooleanField(required=False, default=False)


class BookingCreateSerializer(serializers.Serializer):
    departure_id = serializers.IntegerField(min_value=1)
    adults_count = serializers.IntegerField(min_value=1, default=1)
    children_count = serializers.IntegerField(min_value=0, default=0)
    special_requests = serializers.CharField(required=False, allow_blank=True, default="")
    passengers = BookingPassengerInputSerializer(many=True, required=False, default=list)


class BookingPassengerSerializer(serializers.ModelSerializer):
    class Meta:
        model = BookingPassenger
        fields = ("id", "full_name", "age", "passport_number", "is_lead_traveler")


class BookingSerializer(serializers.ModelSerializer):
    reference_code = serializers.CharField(read_only=True)
    package_title = serializers.CharField(source="departure.package.title", read_only=True)
    start_date = serializers.DateField(source="departure.start_date", read_only=True)
    end_date = serializers.DateField(source="departure.end_date", read_only=True)
    passengers = BookingPassengerSerializer(many=True, read_only=True)

    class Meta:
        model = Booking
        fields = (
            "id",
            "reference_code",
            "departure",
            "package_title",
            "start_date",
            "end_date",
            "adults_count",
            "children_count",
            "unit_price",
            "tax_amount",
            "discount_amount",
            "total_amount",
            "currency",
            "status",
            "expires_at",
            "special_requests",
            "passengers",
            "created_at",
        )
        read_only_fields = fields