from rest_framework.response import Response
from rest_framework.views import exception_handler


def ok(message, data, status=200):
    return Response({"success": True, "message": message, "data": data},
                    status=status)


def api_exception_handler(exc, context):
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
