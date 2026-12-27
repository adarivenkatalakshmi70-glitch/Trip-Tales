from django.conf import settings
from django.core.validators import MinValueValidator
from django.db import models
from django.db.models import Q
from django.utils import timezone

from packages.models import Package


class Booking(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        CONFIRMED = "confirmed", "Confirmed"
        CANCELLED = "cancelled", "Cancelled"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="bookings",
    )
    package = models.ForeignKey(
        Package,
        on_delete=models.PROTECT,
        related_name="bookings",
    )
    booking_date = models.DateTimeField(default=timezone.now)
    travel_date = models.DateField(null=True, blank=True)
    travelers_count = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1)],
    )
    total_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(0)],
    )
    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.PENDING,
    )

    class Meta:
        ordering = ("-booking_date",)
        constraints = [
            models.CheckConstraint(
                condition=Q(travelers_count__gt=0),
                name="booking_travelers_positive",
            ),
            models.CheckConstraint(
                condition=Q(total_price__gte=0),
                name="booking_total_nonnegative",
            ),
        ]

    def __str__(self):
        return f"Booking {self.pk}: {self.user} - {self.package}"
