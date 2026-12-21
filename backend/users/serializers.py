from uuid import uuid4

from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import IntegrityError, transaction
from rest_framework import serializers

from .models import User

EMAIL_TAKEN = "This email is already registered."


class UserSerializer(serializers.ModelSerializer):
    """The user as the API shows it. The password is never included."""

    user_id = serializers.IntegerField(source="id", read_only=True)
    name = serializers.SerializerMethodField()
    role = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ("user_id", "name", "email", "phone", "role")

    def get_name(self, user):
        return user.get_full_name() or user.username

    def get_role(self, user):
        # The database says "traveler"; the API contract says "user".
        return "admin" if user.role == User.Role.ADMIN else "user"


class RegisterSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=100)
    # 150 so that the email also fits in the username column.
    email = serializers.EmailField(max_length=150)
    phone = serializers.RegexField(
        r"^\+?[0-9]{10,15}$",
        error_messages={"invalid": "Enter 10 to 15 digits, optionally starting with +."},
    )
    password = serializers.CharField(write_only=True, trim_whitespace=False, max_length=128)

    def validate_email(self, value):
        value = value.lower()
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(EMAIL_TAKEN)
        return value

    def validate(self, attrs):
        candidate = User(username=attrs["email"], email=attrs["email"], first_name=attrs["name"])
        try:
            validate_password(attrs["password"], user=candidate)
        except DjangoValidationError as error:
            raise serializers.ValidationError({"password": list(error.messages)})
        return attrs

    def create(self, validated_data):
        email = validated_data["email"]
        username = email
        if User.objects.filter(username__iexact=username).exists():
            username = uuid4().hex
        try:
            with transaction.atomic():
                # role is not read from the request, so nobody can sign up as admin.
                return User.objects.create_user(
                    username=username,
                    email=email,
                    password=validated_data["password"],
                    first_name=validated_data["name"],
                    phone=validated_data["phone"],
                )
        except IntegrityError:
            # Two requests registered the same email at the same moment.
            raise serializers.ValidationError({"email": [EMAIL_TAKEN]})


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, trim_whitespace=False, max_length=128)
