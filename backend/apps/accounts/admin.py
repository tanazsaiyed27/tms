from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from .models import TravelerProfile, User


class TravelerProfileInline(admin.StackedInline):
    model = TravelerProfile
    can_delete = False
    extra = 0
    readonly_fields = ("updated_at",)


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ("email", "username", "role", "phone_number", "is_verified", "is_staff", "is_active")
    list_filter = ("role", "is_verified", "is_staff", "is_active", "date_joined")
    search_fields = ("email", "username", "first_name", "last_name", "phone_number")
    ordering = ("-date_joined",)
    inlines = (TravelerProfileInline,)

    fieldsets = BaseUserAdmin.fieldsets + (
        ("Travel System Info", {"fields": ("role", "phone_number", "is_verified")}),
    )
    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ("Travel System Info", {"fields": ("email", "role", "phone_number", "is_verified")}),
    )


@admin.register(TravelerProfile)
class TravelerProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "nationality", "passport_number", "preferred_currency", "updated_at")
    list_filter = ("preferred_currency", "nationality")
    search_fields = ("user__email", "user__username", "passport_number", "emergency_contact_name")
    readonly_fields = ("updated_at",)