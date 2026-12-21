from datetime import timedelta

from django.utils import timezone
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from packages.models import Package
from users.models import User

from .models import Booking


def make_user(email, role=User.Role.TRAVELER):
    return User.objects.create_user(
        username=email, email=email, password="example-password-1",
        first_name=email.split("@")[0], role=role)


class BookingTests(APITestCase):
    def setUp(self):
        self.asha = make_user("asha@example.com")
        self.ravi = make_user("ravi@example.com")
        self.admin = make_user("boss@example.com", User.Role.ADMIN)
        self.package = Package.objects.create(
            package_name="Munnar Hills Getaway", destination="Munnar, Kerala",
            duration=4, price=12500, description="Tea gardens.")
        self.future = (timezone.localdate() + timedelta(days=30)).isoformat()

    def login(self, user):
        token, _ = Token.objects.get_or_create(user=user)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token.key}")

    def book(self, **changes):
        body = {"package_id": self.package.id, "travel_date": self.future,
                "travelers_count": 2, **changes}
        return self.client.post("/api/bookings", body, format="json")

    def test_booking_is_pending_and_priced_by_the_server(self):
        self.login(self.asha)
        reply = self.book(total_price=1, status="confirmed")
        self.assertEqual(reply.status_code, 201)
        booking = reply.json()["data"]["booking"]
        self.assertEqual(booking["total_price"], 25000)
        self.assertEqual(booking["status"], "pending")
        self.assertEqual(booking["package_name"], "Munnar Hills Getaway")
        self.assertEqual(booking["travel_date"], self.future)
        self.assertEqual(booking["booking_id"], Booking.objects.get().id)
        self.assertRegex(booking["created_at"], r"Z$")

    def test_visitors_cannot_book_or_read(self):
        self.assertEqual(self.book().status_code, 401)
        self.assertEqual(self.client.get("/api/bookings").status_code, 401)

    def test_bad_date_count_and_package_are_refused(self):
        self.login(self.asha)
        today = timezone.localdate().isoformat()
        self.assertIn("travel_date", self.book(travel_date=today).json()["errors"])
        self.assertIn("travelers_count", self.book(travelers_count=0).json()["errors"])
        self.package.is_active = False
        self.package.save()
        self.assertIn("package_id", self.book().json()["errors"])
        self.assertEqual(Booking.objects.count(), 0)

    def test_travelers_see_only_their_own_and_admin_sees_all(self):
        self.login(self.asha)
        booking_id = self.book().json()["data"]["booking"]["booking_id"]
        self.login(self.ravi)
        self.assertEqual(self.client.get("/api/bookings").json()["data"]["bookings"], [])
        self.assertEqual(self.client.get(f"/api/bookings/{booking_id}").status_code, 404)
        self.assertEqual(self.client.patch(f"/api/bookings/{booking_id}/cancel").status_code, 404)
        self.login(self.admin)
        bookings = self.client.get("/api/bookings").json()["data"]["bookings"]
        self.assertEqual([b["traveler_email"] for b in bookings], ["asha@example.com"])

    def test_only_admin_changes_status(self):
        self.login(self.asha)
        url = f"/api/bookings/{self.book().json()['data']['booking']['booking_id']}/status"
        self.assertEqual(
            self.client.patch(url, {"status": "confirmed"}, format="json").status_code, 403)
        self.login(self.admin)
        reply = self.client.patch(url, {"status": "Confirmed"}, format="json")
        self.assertEqual(reply.json()["data"]["booking"]["status"], "confirmed")
        self.assertEqual(
            self.client.patch(url, {"status": "lost"}, format="json").status_code, 400)

    def test_traveler_cancels_once(self):
        self.login(self.asha)
        url = f"/api/bookings/{self.book().json()['data']['booking']['booking_id']}/cancel"
        self.assertEqual(self.client.patch(url).json()["data"]["booking"]["status"], "cancelled")
        self.assertEqual(self.client.patch(url).status_code, 400)
