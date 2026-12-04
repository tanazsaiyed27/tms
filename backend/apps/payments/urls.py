from django.urls import path

from .views import PaymentDetailView, PaymentInitiateView, PaymentWebhookView

app_name = "payments"

urlpatterns = [
    path("initiate/", PaymentInitiateView.as_view(), name="payment-initiate"),
    path("<uuid:transaction_id>/", PaymentDetailView.as_view(), name="payment-detail"),
    path("webhook/", PaymentWebhookView.as_view(), name="payment-webhook"),
]