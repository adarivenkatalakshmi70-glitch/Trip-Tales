from datetime import timedelta

from django.utils import timezone
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from bookings.models import Booking
from users.models import User

from .models import Package

MUNNAR = {
    "title": "Munnar Hills Getaway",
    "destination": "Munnar, Kerala",
    "duration_days": 4,
    "price": 12500,
    "description": "Tea gardens, viewpoints and a guided nature walk.",
}


def make_package(**changes):
    values = {
        "package_name": "Munnar Hills Getaway",
        "destination": "Munnar, Kerala",
        "duration": 4,
        "price": 12500,
        "description": "Tea gardens.",
        **changes,
    }
    return Package.objects.create(**values)


class PackageTestCase(APITestCase):
    def login_as(self, role):
        user = User.objects.create_user(
            username=f"{role}@example.com",
            email=f"{role}@example.com",
            password="example-password-1",
            role=role,
        )
        token = Token.objects.create(user=user)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token.key}")
        return user


class ReadTests(PackageTestCase):
    def setUp(self):
        now = timezone.now()
        self.old = make_package(created_at=now - timedelta(days=2))
        self.goa = make_package(
            package_name="Goa Beaches", destination="Goa", price=25000, created_at=now
        )
        make_package(package_name="Gone", is_active=False)

    def titles(self, query=""):
        reply = self.client.get(f"/api/packages{query}")
        self.assertEqual(reply.status_code, 200)
        return [package["title"] for package in reply.json()["data"]["packages"]]

    def test_list_is_newest_first_and_hides_deleted(self):
        self.assertEqual(self.titles(), ["Goa Beaches", "Munnar Hills Getaway"])

    def test_filters(self):
        self.assertEqual(self.titles("?destination=kerala&max_price=20000"), [self.old.package_name])
        self.assertEqual(self.titles("?min_price=20000"), ["Goa Beaches"])
        self.assertEqual(self.titles("?destination=paris"), [])
        self.assertEqual(len(self.titles("?min_price=&destination=")), 2)

    def test_price_filter_must_be_a_number(self):
        for value in ("cheap", "nan", "inf"):
            reply = self.client.get(f"/api/packages?min_price={value}")
            self.assertEqual(reply.status_code, 400, value)
            self.assertIn("min_price", reply.json()["errors"])

    def test_one_package_has_the_contract_fields(self):
        package = self.client.get(f"/api/packages/{self.old.id}").json()["data"]["package"]
        self.assertEqual(
            set(package), set(MUNNAR) | {"package_id", "created_at"}
        )
        self.assertEqual(package["price"], 12500)
        self.assertIsInstance(package["price"], float)
        self.assertRegex(package["created_at"], r"^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$")

    def test_missing_package_gives_404(self):
        reply = self.client.get("/api/packages/999999")
        self.assertEqual(reply.status_code, 404)
        self.assertFalse(reply.json()["success"])

    def test_bad_token_gives_401_even_on_public_pages(self):
        self.client.credentials(HTTP_AUTHORIZATION="Token wrong")
        self.assertEqual(self.client.get("/api/packages").status_code, 401)


class WriteTests(PackageTestCase):
    def test_visitor_gets_401_and_traveler_gets_403(self):
        package = make_package()
        calls = [
            ("post", "/api/packages"),
            ("put", f"/api/packages/{package.id}"),
            ("delete", f"/api/packages/{package.id}"),
        ]
        for method, url in calls:
            reply = getattr(self.client, method)(url, MUNNAR, format="json")
            self.assertEqual(reply.status_code, 401, method)
        self.login_as(User.Role.TRAVELER)
        for method, url in calls:
            reply = getattr(self.client, method)(url, MUNNAR, format="json")
            self.assertEqual(reply.status_code, 403, method)
        package.refresh_from_db()
        self.assertTrue(package.is_active)
        self.assertEqual(Package.objects.count(), 1)

    def test_admin_adds_and_edits(self):
        self.login_as(User.Role.ADMIN)
        reply = self.client.post("/api/packages", MUNNAR, format="json")
        self.assertEqual(reply.status_code, 201)
        self.assertEqual(reply.json()["message"], "Package created")
        package_id = reply.json()["data"]["package"]["package_id"]

        reply = self.client.put(
            f"/api/packages/{package_id}", {**MUNNAR, "price": 13000.50}, format="json"
        )
        self.assertEqual(reply.status_code, 200)
        self.assertEqual(reply.json()["data"]["package"]["price"], 13000.5)

    def test_invalid_values_are_refused(self):
        self.login_as(User.Role.ADMIN)
        bad = {**MUNNAR, "duration_days": 0, "price": 0, "title": "x" * 151}
        reply = self.client.post("/api/packages", bad, format="json")
        self.assertEqual(reply.status_code, 400)
        self.assertEqual(set(reply.json()["errors"]), {"duration_days", "price", "title"})

    def test_edit_needs_every_field(self):
        package = make_package()
        self.login_as(User.Role.ADMIN)
        reply = self.client.put(f"/api/packages/{package.id}", {"price": 1}, format="json")
        self.assertEqual(reply.status_code, 400)

    def test_delete_hides_the_package_and_keeps_bookings(self):
        package = make_package()
        admin = self.login_as(User.Role.ADMIN)
        booking = Booking.objects.create(
            user=admin, package=package, travelers_count=2, total_amount=25000
        )
        reply = self.client.delete(f"/api/packages/{package.id}")
        self.assertEqual(reply.status_code, 200)
        self.assertEqual(reply.json(), {"success": True, "message": "Package deleted", "data": {}})
        self.assertEqual(self.client.get(f"/api/packages/{package.id}").status_code, 404)
        self.assertEqual(self.client.delete(f"/api/packages/{package.id}").status_code, 404)
        self.assertTrue(Booking.objects.filter(pk=booking.pk).exists())

    def test_wrong_method_gives_405(self):
        package = make_package()
        self.login_as(User.Role.ADMIN)
        reply = self.client.patch(f"/api/packages/{package.id}", {}, format="json")
        self.assertEqual(reply.status_code, 405)
