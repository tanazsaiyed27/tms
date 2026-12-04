from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.exceptions import ValidationError as DRFValidationError

from .models import Booking
from .serializers import BookingCreateSerializer, BookingSerializer
from .services import cancel_booking, create_booking


class BookingListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        bookings = (
            Booking.objects.filter(traveler=request.user)
            .select_related("departure", "departure__package")
            .prefetch_related("passengers")
        )
        serializer = BookingSerializer(bookings, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        input_serializer = BookingCreateSerializer(data=request.data)
        input_serializer.is_valid(raise_exception=True)
        data = input_serializer.validated_data

        try:
            booking = create_booking(
                traveler=request.user,
                departure_id=data["departure_id"],
                adults_count=data["adults_count"],
                children_count=data["children_count"],
                passengers=data["passengers"],
                special_requests=data["special_requests"],
            )
        except DjangoValidationError as exc:
            raise DRFValidationError(exc.messages)

        output_serializer = BookingSerializer(booking)
        return Response(output_serializer.data, status=status.HTTP_201_CREATED)


class BookingDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk: int):
        booking = (
            Booking.objects.filter(pk=pk, traveler=request.user)
            .select_related("departure", "departure__package")
            .prefetch_related("passengers")
            .first()
        )
        if booking is None:
            return Response({"detail": "Booking not found."}, status=status.HTTP_404_NOT_FOUND)
        return Response(BookingSerializer(booking).data, status=status.HTTP_200_OK)


class BookingCancelView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk: int):
        booking = Booking.objects.filter(pk=pk, traveler=request.user).first()
        if booking is None:
            return Response({"detail": "Booking not found."}, status=status.HTTP_404_NOT_FOUND)

        try:
            updated_booking = cancel_booking(booking_id=booking.pk, actor=request.user)
        except DjangoValidationError as exc:
            raise DRFValidationError(exc.messages)

        return Response(BookingSerializer(updated_booking).data, status=status.HTTP_200_OK)