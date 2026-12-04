from django.contrib import admin

from .models import Booking, BookingPassenger


class BookingPassengerInline(admin.TabularInline):
    model = BookingPassenger
    extra = 1
    fields = ("full_name", "age", "passport_number", "is_lead_traveler")


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        "reference_code",
        "traveler",
        "departure",
        "total_travelers",
        "total_amount",
        "currency",
        "status",
        "expires_at",
        "created_at",
    )
    list_filter = ("status", "currency", "departure__start_date", "created_at")
    search_fields = (
        "reference_code",
        "traveler__email",
        "traveler__username",
        "departure__package__title",
        "passengers__full_name",
    )
    readonly_fields = ("reference_code", "total_travelers", "created_at", "updated_at")
    autocomplete_fields = ("traveler", "departure")
    date_hierarchy = "created_at"
    inlines = (BookingPassengerInline,)


@admin.register(BookingPassenger)
class BookingPassengerAdmin(admin.ModelAdmin):
    list_display = ("full_name", "booking", "age", "passport_number", "is_lead_traveler")
    list_filter = ("is_lead_traveler",)
    search_fields = ("full_name", "passport_number", "booking__reference_code", "booking__traveler__email")
    autocomplete_fields = ("booking",)