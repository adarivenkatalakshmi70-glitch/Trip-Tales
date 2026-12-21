"""Fill the database with sample packages and two demo accounts.

    python manage.py seed_demo

It is safe to run again: rows are updated, not duplicated. The demo password
is read from DEMO_PASSWORD in .env.
"""
import json
import os
from pathlib import Path

from django.conf import settings
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from packages.models import Package
from users.models import User

# The same packages the website has photos and itineraries for. The website
# matches them by title.
PACKAGES = json.loads(
    Path(__file__).with_name("seed_packages.json").read_text(encoding="utf-8")
)

ACCOUNTS = [
    ("admin@triptales.test", "Demo Admin", "9000000001", User.Role.ADMIN),
    ("traveler@triptales.test", "Demo Traveler", "9000000002", User.Role.TRAVELER),
]


class Command(BaseCommand):
    help = "Add sample packages, one admin and one traveler."

    def add_arguments(self, parser):
        parser.add_argument(
            "--force", action="store_true", help="Run even when DJANGO_DEBUG is off."
        )

    @transaction.atomic
    def handle(self, *args, **options):
        # Demo accounts must not appear on a live site by accident.
        if not settings.DEBUG and not options["force"]:
            raise CommandError("DJANGO_DEBUG is off. Use --force if you really mean it.")
        password = os.getenv("DEMO_PASSWORD")
        if not password or len(password) < 8:
            raise CommandError("Set DEMO_PASSWORD (8 characters or more) in .env first.")

        for package in PACKAGES:
            Package.objects.update_or_create(
                package_name=package["title"],
                defaults={
                    "destination": package["destination"],
                    "duration": package["duration_days"],
                    "price": package["price"],
                    "description": package["description"],
                    "available_slots": 20,
                    "is_active": True,
                },
            )

        for email, name, phone, role in ACCOUNTS:
            user = User.objects.filter(email=email).first() or User(username=email, email=email)
            user.first_name, user.phone, user.role = name, phone, role
            user.is_active = True
            user.set_password(password)
            user.save()

        self.stdout.write(self.style.SUCCESS(
            f"Ready: {len(PACKAGES)} packages, admin@triptales.test and "
            "traveler@triptales.test (password is DEMO_PASSWORD in .env)."
        ))
