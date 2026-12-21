from django.utils import timezone
from rest_framework import serializers

from packages.models import Package  # confirm app name
from .models import Booking


class BookingSerializer(serializers.ModelSerializer):
    # Only active (not deleted) packages can be booked
    package_id = serializers.PrimaryKeyRelatedField(
        source="package", queryset=Package.objects.filter(is_active=True))
    package_name = serializers.CharField(source="package.package_name", read_only=True)
    travelers_count = serializers.IntegerField(min_value=1)

    class Meta:
        model = Booking
        fields = ["booking_id", "package_id", "package_name", "travel_date",
                  "travelers_count", "total_price", "status", "created_at"]
        read_only_fields = ["total_price", "status", "created_at"]

    def validate_travel_date(self, value):
        if value <= timezone.localdate():
            raise serializers.ValidationError("Choose a future date.")
        return value
