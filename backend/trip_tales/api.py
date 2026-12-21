"""Shared pieces of the REST API: reply format, errors and permissions."""
from rest_framework.permissions import BasePermission
from rest_framework.response import Response
from rest_framework.views import exception_handler


def success(message, data=None, status=200):
    return Response(
        {"success": True, "message": message, "data": data if data is not None else {}},
        status=status,
    )


def failure(message, errors=None, status=400):
    return Response(
        {"success": False, "message": message, "errors": errors or {}},
        status=status,
    )


def api_exception_handler(exc, context):
    """Turn DRF's error replies into {success, message, errors}."""
    response = exception_handler(exc, context)
    if response is None:
        return None

    data = response.data
    message, errors = "Validation failed", {}
    if isinstance(data, dict) and "detail" in data:
        message = str(data["detail"])
    elif isinstance(data, dict):
        errors = data
    elif data:
        message = str(data[0])

    response.data = {"success": False, "message": message, "errors": errors}
    return response


class IsAdminRole(BasePermission):
    """Allows only logged-in users whose role is admin."""

    message = "Only an admin can do this."

    def has_permission(self, request, view):
        user = request.user
        return bool(user and user.is_authenticated and user.role == user.Role.ADMIN)
