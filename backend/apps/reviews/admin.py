from django.contrib import admin

from .models import Review


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = (
        "package",
        "traveler",
        "rating",
        "title",
        "is_verified_trip",
        "is_published",
        "created_at",
    )
    list_filter = ("rating", "is_verified_trip", "is_published", "created_at", "package__primary_destination")
    search_fields = (
        "title",
        "comment",
        "traveler__email",
        "traveler__username",
        "package__title",
        "booking__reference_code",
    )
    readonly_fields = ("created_at", "updated_at")
    autocomplete_fields = ("package", "traveler", "booking")
    list_editable = ("is_published",)