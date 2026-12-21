"""Fill the database with sample packages and two demo accounts.

    python manage.py seed_demo

It is safe to run again: rows are updated, not duplicated. The demo password
is read from DEMO_PASSWORD in .env.
"""
import os

from django.conf import settings
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from packages.models import Package
from users.models import User

PACKAGES = [
    ("Munnar Hills Getaway", "Munnar, Kerala", 4, 12500,
     "Tea gardens, viewpoints and a guided nature walk."),
    ("Goa Beach Break", "Goa", 3, 9800,
     "North Goa beaches, Fort Aguada and an evening river cruise."),
    ("Jaipur and Jaisalmer Heritage", "Jaipur and Jaisalmer, Rajasthan", 6, 28900,
     "Forts, haveli stays and a camel safari in the Thar desert."),
    ("Kashmir Valleys", "Srinagar and Gulmarg, Kashmir", 5, 34500,
     "A shikara ride on Dal Lake and the Gulmarg gondola."),
    ("Meghalaya Root Bridges", "Shillong and Cherrapunji, Meghalaya", 6, 31000,
     "Living root bridges, limestone caves and the Umngot river."),
    ("Ladakh High Passes", "Leh and Nubra, Ladakh", 7, 42000,
     "Khardung La, Nubra Valley dunes and a night by Pangong Lake."),
]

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

        for title, destination, days, price, description in PACKAGES:
            Package.objects.update_or_create(
                package_name=title,
                defaults={
                    "destination": destination,
                    "duration": days,
                    "price": price,
                    "description": description,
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
