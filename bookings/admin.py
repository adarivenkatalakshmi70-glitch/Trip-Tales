from django.contrib import admin

from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "user",
        "package",
        "booking_date",
        "travelers_count",
        "total_amount",
        "status",
    )
    list_filter = ("status", "booking_date")
    search_fields = ("user__username", "user__email", "package__package_name")
    autocomplete_fields = ("user", "package")
