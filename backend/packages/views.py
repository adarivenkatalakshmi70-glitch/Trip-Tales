from rest_framework.generics import get_object_or_404
from rest_framework.permissions import SAFE_METHODS, AllowAny
from rest_framework.views import APIView

from trip_tales.api import IsAdminRole, success

from .models import Package
from .serializers import PackageFilterSerializer, PackageSerializer


class AnyoneReadsAdminWrites(APIView):
    def get_permissions(self):
        if self.request.method in SAFE_METHODS:
            return [AllowAny()]
        return [IsAdminRole()]


class PackageList(AnyoneReadsAdminWrites):
    """GET /api/packages and POST /api/packages."""

    def get(self, request):
        # An empty filter such as ?min_price= is the same as no filter.
        filters = PackageFilterSerializer(
            data={key: value for key, value in request.query_params.items() if value}
        )
        filters.is_valid(raise_exception=True)
        wanted = filters.validated_data

        packages = Package.objects.filter(is_active=True)
        if "destination" in wanted:
            packages = packages.filter(destination__icontains=wanted["destination"])
        if "min_price" in wanted:
            packages = packages.filter(price__gte=wanted["min_price"])
        if "max_price" in wanted:
            packages = packages.filter(price__lte=wanted["max_price"])
        packages = packages.order_by("-created_at", "-id")

        return success(
            "Packages fetched",
            {"packages": PackageSerializer(packages, many=True).data},
        )

    def post(self, request):
        serializer = PackageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return success("Package created", {"package": serializer.data}, status=201)


class PackageDetail(AnyoneReadsAdminWrites):
    """GET, PUT and DELETE /api/packages/{id}."""

    def _package(self, pk):
        return get_object_or_404(Package.objects.filter(is_active=True), pk=pk)

    def get(self, request, pk):
        return success("Package fetched", {"package": PackageSerializer(self._package(pk)).data})

    def put(self, request, pk):
        serializer = PackageSerializer(self._package(pk), data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return success("Package updated", {"package": serializer.data})

    def delete(self, request, pk):
        # Hide the package instead of erasing it, so old bookings keep working.
        package = self._package(pk)
        package.is_active = False
        package.save(update_fields=["is_active"])
        return success("Package deleted")
