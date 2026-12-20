from django.urls import path

from . import views

urlpatterns = [
    path("api/bookings", views.BookingListCreate.as_view()),
    path("api/bookings/<int:pk>/status", views.update_status),
]
