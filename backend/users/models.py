from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        TRAVELER = "traveler", "Traveler"
        ADMIN = "admin", "Admin"

    email = models.EmailField(unique=True)
    role = models.CharField(
        max_length=10,
        choices=Role.choices,
        default=Role.TRAVELER,
    )
    phone = models.CharField(max_length=16, blank=True)

    def save(self, *args, **kwargs):
        # Emails are stored in small letters so that login ignores capitals.
        self.email = (self.email or "").strip().lower()
        # Accounts made with createsuperuser are admins in the API too.
        if self._state.adding and self.is_superuser:
            self.role = self.Role.ADMIN
        super().save(*args, **kwargs)

    def __str__(self):
        return self.username
