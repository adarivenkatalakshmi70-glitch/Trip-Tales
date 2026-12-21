from datetime import timezone as dt_timezone

from django.utils import timezone
from rest_framework import serializers

from packages.models import Package

from .models import Booking

MAX_TRAVELERS = 50


class BookingSerializer(serializers.ModelSerializer):
    booking_id = serializers.IntegerField(source="id", read_only=True)
    # Only active (not deleted) packages can be booked
    package_id = serializers.PrimaryKeyRelatedField(
        source="package", queryset=Package.objects.filter(is_active=True))
    package_name = serializers.CharField(source="package.package_name", read_only=True)
    destination = serializers.CharField(source="package.destination", read_only=True)
    traveler_name = serializers.SerializerMethodField()
    traveler_email = serializers.EmailField(source="user.email", read_only=True)
    travel_date = serializers.DateField()
    travelers_count = serializers.IntegerField(min_value=1, max_value=MAX_TRAVELERS)
    created_at = serializers.DateTimeField(
        source="booking_date", read_only=True,
        format="%Y-%m-%dT%H:%M:%SZ", default_timezone=dt_timezone.utc)

    class Meta:
        model = Booking
        fields = ["booking_id", "package_id", "package_name", "destination",
                  "traveler_name", "traveler_email", "travel_date",
                  "travelers_count", "total_price", "status", "created_at"]
        read_only_fields = ["total_price", "status"]

    def get_traveler_name(self, booking):
        return booking.user.get_full_name() or booking.user.username

    def validate_travel_date(self, value):
        if value <= timezone.localdate():
            raise serializers.ValidationError("Choose a future date.")
        return value
