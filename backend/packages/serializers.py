from datetime import timezone
from decimal import Decimal

from rest_framework import serializers

from .models import Package


class PackageSerializer(serializers.ModelSerializer):
    """Maps the names in the API contract to the database columns."""

    package_id = serializers.IntegerField(source="id", read_only=True)
    title = serializers.CharField(source="package_name", max_length=150)
    destination = serializers.CharField(max_length=100)
    duration_days = serializers.IntegerField(source="duration", min_value=1, max_value=32767)
    price = serializers.DecimalField(max_digits=10, decimal_places=2, min_value=Decimal("0.01"))
    description = serializers.CharField()
    created_at = serializers.DateTimeField(
        read_only=True, format="%Y-%m-%dT%H:%M:%SZ", default_timezone=timezone.utc
    )

    class Meta:
        model = Package
        fields = (
            "package_id",
            "title",
            "destination",
            "duration_days",
            "price",
            "description",
            "created_at",
        )


class PackageFilterSerializer(serializers.Serializer):
    """Checks the query string of GET /api/packages."""

    destination = serializers.CharField(required=False)
    min_price = serializers.DecimalField(max_digits=12, decimal_places=2, required=False)
    max_price = serializers.DecimalField(max_digits=12, decimal_places=2, required=False)
