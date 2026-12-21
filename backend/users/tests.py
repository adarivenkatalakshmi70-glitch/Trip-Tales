from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from .models import User

NEW_USER = {
    "name": "Asha Rao",
    "email": "Asha@Example.com",
    "phone": "9876543210",
    "password": "example-password-1",
}


class RegisterTests(APITestCase):
    def register(self, **changes):
        return self.client.post("/api/auth/register", {**NEW_USER, **changes}, format="json")

    def test_register_logs_the_user_in(self):
        reply = self.register()
        self.assertEqual(reply.status_code, 201)
        body = reply.json()
        self.assertTrue(body["success"])
        user = User.objects.get()
        self.assertEqual(
            body["data"]["user"],
            {
                "user_id": user.id,
                "name": "Asha Rao",
                "email": "asha@example.com",
                "phone": "9876543210",
                "role": "user",
            },
        )
        self.assertEqual(body["data"]["token"], Token.objects.get(user=user).key)
        self.assertNotEqual(user.password, NEW_USER["password"])

    def test_role_in_the_request_is_ignored(self):
        reply = self.register(role="admin")
        self.assertEqual(reply.json()["data"]["user"]["role"], "user")
        self.assertEqual(User.objects.get().role, User.Role.TRAVELER)

    def test_email_cannot_be_used_twice(self):
        self.register()
        reply = self.register(email="ASHA@example.com")
        self.assertEqual(reply.status_code, 400)
        self.assertEqual(reply.json()["errors"]["email"], ["This email is already registered."])

    def test_bad_fields_are_named(self):
        reply = self.register(email="nope", phone="12ab", password="12345678")
        self.assertEqual(reply.status_code, 400)
        self.assertEqual(reply.json()["message"], "Validation failed")
        self.assertIn("email", reply.json()["errors"])
        self.assertIn("phone", reply.json()["errors"])

    def test_weak_password_is_refused(self):
        for password in ("short1", "12345678901", "password"):
            reply = self.register(password=password)
            self.assertEqual(reply.status_code, 400, password)
            self.assertIn("password", reply.json()["errors"])

    def test_all_fields_are_required(self):
        reply = self.client.post("/api/auth/register", {}, format="json")
        self.assertEqual(set(reply.json()["errors"]), set(NEW_USER))


class LoginTests(APITestCase):
    def setUp(self):
        User.objects.create_user(
            username="asha@example.com",
            email="asha@example.com",
            password="example-password-1",
        )

    def login(self, email="ASHA@example.com", password="example-password-1", **headers):
        return self.client.post(
            "/api/auth/login", {"email": email, "password": password}, format="json", **headers
        )

    def test_login_ignores_capital_letters_in_email(self):
        reply = self.login()
        self.assertEqual(reply.status_code, 200)
        self.assertEqual(reply.json()["message"], "Login successful")
        self.assertIn("token", reply.json()["data"])

    def test_wrong_password_or_email_gives_401(self):
        for reply in (self.login(password="wrong-pass-1"), self.login(email="who@example.com")):
            self.assertEqual(reply.status_code, 401)
            self.assertEqual(
                reply.json(),
                {"success": False, "message": "Invalid email or password", "errors": {}},
            )

    def test_missing_field_gives_400(self):
        reply = self.client.post("/api/auth/login", {"email": "a@b.com"}, format="json")
        self.assertEqual(reply.status_code, 400)
        self.assertIn("password", reply.json()["errors"])

    def test_old_token_does_not_block_login(self):
        self.assertEqual(self.login(HTTP_AUTHORIZATION="Token stale").status_code, 200)

    def test_superuser_is_an_admin(self):
        User.objects.create_superuser("boss", "Boss@Example.com", "example-password-1")
        reply = self.login(email="boss@example.com")
        self.assertEqual(reply.json()["data"]["user"]["role"], "admin")

    def test_react_dev_server_may_call_the_api(self):
        for origin in ("http://localhost:5173", "http://127.0.0.1:5173"):
            reply = self.client.options(
                "/api/auth/login",
                HTTP_ORIGIN=origin,
                HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
            )
            self.assertEqual(reply.headers.get("access-control-allow-origin"), origin)
        reply = self.client.options(
            "/api/auth/login",
            HTTP_ORIGIN="http://evil.example",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
        )
        self.assertNotIn("access-control-allow-origin", reply.headers)
