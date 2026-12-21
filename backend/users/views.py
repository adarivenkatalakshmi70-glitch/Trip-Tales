from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.permissions import AllowAny

from trip_tales.api import failure, success

from .models import User
from .serializers import LoginSerializer, RegisterSerializer, UserSerializer


def _session(user):
    token, _ = Token.objects.get_or_create(user=user)
    return {"token": token.key, "user": UserSerializer(user).data}


# Register and login ignore any Authorization header, so an old token left in
# the browser cannot stop someone from signing in again.
@api_view(["POST"])
@authentication_classes([])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    user = serializer.save()
    return success("Account created", _session(user), status=201)


@api_view(["POST"])
@authentication_classes([])
@permission_classes([AllowAny])
def login(request):
    serializer = LoginSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    email = serializer.validated_data["email"]
    password = serializer.validated_data["password"]

    account = User.objects.filter(email__iexact=email).first()
    if account is None:
        # Spend the same time as a real check, so timing does not reveal
        # which emails are registered.
        User().set_password(password)
        user = None
    else:
        user = authenticate(request, username=account.username, password=password)

    if user is None:
        return failure("Invalid email or password", status=401)
    return success("Login successful", _session(user))
