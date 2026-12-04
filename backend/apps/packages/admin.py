from django.contrib import admin

from .models import ItineraryItem, Package, PackageDeparture


class ItineraryItemInline(admin.TabularInline):
    model = ItineraryItem
    extra = 1
    fields = ("day_number", "title", "attraction", "meals_included", "accommodation_note")
    autocomplete_fields = ("attraction",)


class PackageDepartureInline(admin.TabularInline):
    model = PackageDeparture
    extra = 1
    fields = ("start_date", "end_date", "total_capacity", "booked_slots", "price_override", "is_open")


@admin.register(Package)
class PackageAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "primary_destination",
        "duration_days",
        "duration_nights",
        "base_price",
        "currency",
        "status",
        "created_by",
    )
    list_filter = ("status", "currency", "primary_destination__country", "primary_destination", "created_at")
    search_fields = ("title", "slug", "summary", "primary_destination__name", "created_by__email")
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("created_at", "updated_at")
    autocomplete_fields = ("created_by", "primary_destination")
    inlines = (ItineraryItemInline, PackageDepartureInline)


@admin.register(PackageDeparture)
class PackageDepartureAdmin(admin.ModelAdmin):
    list_display = (
        "package",
        "start_date",
        "end_date",
        "booked_slots",
        "total_capacity",
        "available_slots",
        "effective_price",
        "is_open",
    )
    list_filter = ("is_open", "start_date", "package__primary_destination")
    search_fields = ("package__title", "package__primary_destination__name")
    autocomplete_fields = ("package",)