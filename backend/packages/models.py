from django.core.validators import MinValueValidator
from django.db import models
from django.db.models import Q
from django.utils import timezone


class Package(models.Model):
    package_name = models.CharField(max_length=200)
    destination = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(0)],
    )
    duration = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1)],
        help_text="Duration in days.",
    )
    available_slots = models.PositiveIntegerField(default=0)
    image = models.ImageField(upload_to="packages/", blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(default=timezone.now, editable=False)

    class Meta:
        ordering = ("package_name",)
        constraints = [
            models.CheckConstraint(
                condition=Q(price__gte=0),
                name="package_price_nonnegative",
            ),
            models.CheckConstraint(
                condition=Q(duration__gt=0),
                name="package_duration_positive",
            ),
        ]

    def __str__(self):
        return self.package_name
