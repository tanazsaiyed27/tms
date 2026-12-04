from django.db import models


class Destination(models.Model):
    name = models.CharField(max_length=150)
    slug = models.SlugField(max_length=170, unique=True)
    country = models.CharField(max_length=100, db_index=True)
    region = models.CharField(max_length=100, blank=True)
    description = models.TextField(blank=True)
    best_season = models.CharField(max_length=120, blank=True)
    is_active = models.BooleanField(default=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["name"]

    def __str__(self) -> str:
        return f"{self.name}, {self.country}"


class Attraction(models.Model):
    class Category(models.TextChoices):
        LANDMARK = "LANDMARK", "Landmark"
        MUSEUM = "MUSEUM", "Museum"
        NATURE = "NATURE", "Nature & Outdoors"
        CULTURE = "CULTURE", "Culture & Heritage"
        ADVENTURE = "ADVENTURE", "Adventure"

    destination = models.ForeignKey(
        Destination,
        on_delete=models.CASCADE,
        related_name="attractions",
    )
    name = models.CharField(max_length=160)
    category = models.CharField(
        max_length=20,
        choices=Category.choices,
        default=Category.LANDMARK,
    )
    description = models.TextField(blank=True)
    estimated_hours = models.DecimalField(
        max_digits=4,
        decimal_places=1,
        null=True,
        blank=True,
    )
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["destination__name", "name"]
        unique_together = [("destination", "name")]

    def __str__(self) -> str:
        return f"{self.name} ({self.destination.name})"