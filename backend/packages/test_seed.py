import os
from io import StringIO
from unittest import mock

from django.core.management import CommandError, call_command
from django.test import override_settings
from rest_framework.test import APITestCase

from users.models import User

from .management.commands.seed_demo import PACKAGES
from .models import Package

PASSWORD = "seed-test-password-1"


@override_settings(DEBUG=True)
@mock.patch.dict(os.environ, {"DEMO_PASSWORD": PASSWORD})
class SeedDemoTests(APITestCase):
    def seed(self):
        call_command("seed_demo", stdout=StringIO())

    def test_running_twice_does_not_duplicate(self):
        self.seed()
        self.seed()
        self.assertEqual(Package.objects.count(), len(PACKAGES))
        self.assertEqual(User.objects.count(), 2)

    def test_demo_accounts_can_log_in_with_their_roles(self):
        self.seed()
        for email, role in (("admin@triptales.test", "admin"), ("traveler@triptales.test", "user")):
            reply = self.client.post(
                "/api/auth/login", {"email": email, "password": PASSWORD}, format="json"
            )
            self.assertEqual(reply.status_code, 200)
            self.assertEqual(reply.json()["data"]["user"]["role"], role)

    def test_refuses_when_debug_is_off(self):
        with override_settings(DEBUG=False), self.assertRaises(CommandError):
            self.seed()
        self.assertEqual(User.objects.count(), 0)
