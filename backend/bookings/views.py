from django.utils import timezone
from rest_framework.decorators import api_view, permission_classes
from rest_framework.exceptions import ValidationError
from rest_framework.generics import get_object_or_404
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView

from trip_tales.api import IsAdminRole, failure, success

from .models import Booking
from .serializers import BookingSerializer


def visible_to(user):
    """Admins see every booking. Travelers see only their own."""
    bookings = Booking.objects.select_related("package", "user")
    if user.role == user.Role.ADMIN:
        return bookings
    return bookings.filter(user=user)


def booking_reply(message, booking, status=200):
    return success(message, {"booking": BookingSerializer(booking).data}, status)


class BookingList(APIView):
    """GET /api/bookings and POST /api/bookings."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        bookings = visible_to(request.user).order_by("-travel_date", "-id")
        return success("Bookings fetched",
                       {"bookings": BookingSerializer(bookings, many=True).data})

    def post(self, request):
        serializer = BookingSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        # The price and status are set here, never taken from the request.
        booking = serializer.save(
            user=request.user,
            status=Booking.Status.PENDING,
            total_price=data["package"].price * data["travelers_count"])
        return booking_reply("Booking created", booking, 201)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def booking_detail(request, pk):
    return booking_reply("Booking fetched", get_object_or_404(visible_to(request.user), pk=pk))


@api_view(["PATCH"])
@permission_classes([IsAdminRole])
def update_status(request, pk):
    new = str(request.data.get("status", "")).lower()
    if new not in Booking.Status.values:
        raise ValidationError({"status": ["Use pending, confirmed or cancelled."]})
    booking = get_object_or_404(visible_to(request.user), pk=pk)
    booking.status = new
    booking.save(update_fields=["status"])
    return booking_reply("Status updated", booking)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def cancel_booking(request, pk):
    """A traveler cancels their own booking before the travel date."""
    booking = get_object_or_404(
        Booking.objects.select_related("package", "user").filter(user=request.user), pk=pk)
    if booking.status == Booking.Status.CANCELLED:
        return failure("This booking is already cancelled.")
    if booking.travel_date and booking.travel_date <= timezone.localdate():
        return failure("Bookings can't be cancelled on or after the travel date.")
    booking.status = Booking.Status.CANCELLED
    booking.save(update_fields=["status"])
    return booking_reply("Booking cancelled", booking)
