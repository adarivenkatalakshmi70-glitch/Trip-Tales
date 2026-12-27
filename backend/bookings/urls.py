from django.urls import path

from . import views

urlpatterns = [
    path("bookings", views.BookingList.as_view()),
    path("bookings/<int:pk>", views.booking_detail),
    path("bookings/<int:pk>/status", views.update_status),
    path("bookings/<int:pk>/cancel", views.cancel_booking),
]
