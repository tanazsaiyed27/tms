from django.contrib import admin

from .models import Payment, Refund


class RefundInline(admin.TabularInline):
    model = Refund
    extra = 0
    fields = ("amount", "status", "gateway_refund_id", "reason", "created_at", "processed_at")
    readonly_fields = ("created_at",)


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = (
        "transaction_id",
        "booking",
        "provider",
        "amount",
        "currency",
        "status",
        "paid_at",
        "created_at",
    )
    list_filter = ("status", "provider", "currency", "created_at")
    search_fields = (
        "transaction_id",
        "gateway_payment_intent_id",
        "gateway_charge_id",
        "booking__reference_code",
        "booking__traveler__email",
    )
    readonly_fields = ("transaction_id", "created_at", "updated_at")
    autocomplete_fields = ("booking",)
    date_hierarchy = "created_at"
    inlines = (RefundInline,)


@admin.register(Refund)
class RefundAdmin(admin.ModelAdmin):
    list_display = ("id", "payment", "amount", "status", "gateway_refund_id", "created_at", "processed_at")
    list_filter = ("status", "payment__provider", "created_at")
    search_fields = ("gateway_refund_id", "reason", "payment__transaction_id", "payment__booking__reference_code")
    readonly_fields = ("created_at",)
    autocomplete_fields = ("payment",)