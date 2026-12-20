from django.shortcuts import get_object_or_404
from rest_framework import generics
from rest_framework.decorators import api_view, permission_classes
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework.permissions import IsAuthenticated

from .models import Booking
from .responses import ok
from .serializers import BookingSerializer


class BookingListCreate(generics.ListCreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = Booking.objects.select_related("package").order_by("-travel_date")
        if self.request.user.role == "admin":
            return qs
        return qs.filter(user=self.request.user)

    def list(self, request, *args, **kwargs):
        serializer = self.get_serializer(self.get_queryset(), many=True)
        return ok("Bookings fetched", {"bookings": serializer.data})

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        serializer.save(
            user=request.user,
            status="Pending",
            total_price=data["package"].price * data["travelers_count"])
        return ok("Booking created", {"booking": serializer.data}, 201)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def update_status(request, pk):
    if request.user.role != "admin":
        raise PermissionDenied("Admins only")
    new = request.data.get("status")
    if new not in ["Pending", "Confirmed", "Cancelled"]:
        raise ValidationError({"status": ["Invalid status."]})
    booking = get_object_or_404(Booking, pk=pk)
    booking.status = new
    booking.save(update_fields=["status"])
    return ok("Status updated", {"booking": BookingSerializer(booking).data})
