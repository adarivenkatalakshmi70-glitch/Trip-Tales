from django.contrib import admin

from .models import Package


@admin.register(Package)
class PackageAdmin(admin.ModelAdmin):
    list_display = (
        "package_name",
        "destination",
        "price",
        "duration",
        "available_slots",
        "is_active",
    )
    list_filter = ("is_active", "destination")
    search_fields = ("package_name", "destination")
