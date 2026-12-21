from django.urls import path

from . import views

urlpatterns = [
    path("packages", views.PackageList.as_view()),
    path("packages/<int:pk>", views.PackageDetail.as_view()),
]
