from django.conf import settings
from django.db import models


class Package(models.Model):
    class Status(models.TextChoices):
        DRAFT = "DRAFT", "Draft"
        PUBLISHED = "PUBLISHED", "Published"
        ARCHIVED = "ARCHIVED", "Archived"

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="created_packages",
    )
    primary_destination = models.ForeignKey(
        "destinations.Destination",
        on_delete=models.PROTECT,
        related_name="packages",
    )
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True)
    summary = models.TextField(blank=True)
    duration_days = models.PositiveIntegerField()
    duration_nights = models.PositiveIntegerField()
    base_price = models.DecimalField(max_digits=12, decimal_places=2)
    currency = models.CharField(max_length=3, default="USD")
    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.DRAFT,
        db_index=True,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.title


class ItineraryItem(models.Model):
    package = models.ForeignKey(
        Package,
        on_delete=models.CASCADE,
        related_name="itinerary_items",
    )
    day_number = models.PositiveIntegerField()
    title = models.CharField(max_length=180)
    description = models.TextField(blank=True)
    attraction = models.ForeignKey(
        "destinations.Attraction",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="itinerary_items",
    )
    accommodation_note = models.CharField(max_length=200, blank=True)
    meals_included = models.CharField(max_length=100, blank=True)

    class Meta:
        ordering = ["day_number", "id"]
        unique_together = [("package", "day_number", "title")]

    def __str__(self) -> str:
        return f"Day {self.day_number}: {self.title}"


class PackageDeparture(models.Model):
    package = models.ForeignKey(
        Package,
        on_delete=models.CASCADE,
        related_name="departures",
    )
    start_date = models.DateField(db_index=True)
    end_date = models.DateField()
    price_override = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        null=True,
        blank=True,
    )
    total_capacity = models.PositiveIntegerField()
    booked_slots = models.PositiveIntegerField(default=0)
    is_open = models.BooleanField(default=True, db_index=True)

    class Meta:
        ordering = ["start_date"]
        unique_together = [("package", "start_date")]
        constraints = [
            models.CheckConstraint(
                condition=models.Q(booked_slots__lte=models.F("total_capacity")),
                name="departure_booked_lte_capacity",
            ),
            models.CheckConstraint(
                condition=models.Q(end_date__gte=models.F("start_date")),
                name="departure_end_gte_start",
            ),
        ]

    @property
    def available_slots(self) -> int:
        return max(0, self.total_capacity - self.booked_slots)

    @property
    def effective_price(self):
        return self.price_override if self.price_override is not None else self.package.base_price

    def __str__(self) -> str:
        return f"{self.package.title} ({self.start_date})"