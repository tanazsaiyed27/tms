from django.contrib import admin

from .models import Attraction, Destination


class AttractionInline(admin.TabularInline):
    model = Attraction
    extra = 1
    fields = ("name", "category", "estimated_hours", "is_active")


@admin.register(Destination)
class DestinationAdmin(admin.ModelAdmin):
    list_display = ("name", "country", "region", "best_season", "is_active", "updated_at")
    list_filter = ("country", "is_active", "created_at")
    search_fields = ("name", "country", "region", "description")
    prepopulated_fields = {"slug": ("name",)}
    readonly_fields = ("created_at", "updated_at")
    inlines = (AttractionInline,)


@admin.register(Attraction)
class AttractionAdmin(admin.ModelAdmin):
    list_display = ("name", "destination", "category", "estimated_hours", "is_active")
    list_filter = ("category", "is_active", "destination__country", "destination")
    search_fields = ("name", "destination__name", "destination__country", "description")