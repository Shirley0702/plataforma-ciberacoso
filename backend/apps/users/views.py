from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken, TokenError

from .permissions import IsLearningParticipant
from .serializers import (
    RegisterSerializer,
    PasswordChangeSerializer,
    PasswordResetRequestSerializer,
    PasswordResetSerializer,
    ProfileUpdateSerializer,
    ResendVerificationSerializer,
    UserSerializer,
    VerifyEmailSerializer,
)
from .university_email import find_university
from .use_cases import (
    build_dashboard_summary,
    close_all_sessions,
    request_password_reset,
    resend_verification_code,
    reset_password,
    verify_email_code,
)


class RegisterView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "registration"

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(
            {
                "email": user.email,
                "detail": "Enviamos un código de verificación a tu correo institucional.",
            },
            status=status.HTTP_201_CREATED,
        )


class UniversityLookupView(APIView):
    """Universidad de un dominio de correo. Recibe solo el dominio, nunca el correo completo."""

    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "university_lookup"

    def get(self, request):
        university = find_university(request.query_params.get("domain", "")[:253])
        return Response(
            {
                "recognized": university is not None,
                "name": university.name if university else "",
            }
        )


class VerifyEmailView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "email_verification"

    def post(self, request):
        serializer = VerifyEmailSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = verify_email_code(**serializer.validated_data)
        refresh = RefreshToken.for_user(user)
        return Response(
            {
                "user": UserSerializer(user).data,
                "access": str(refresh.access_token),
                "refresh": str(refresh),
            }
        )


class ResendEmailVerificationView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "email_verification_resend"

    def post(self, request):
        serializer = ResendVerificationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        resend_verification_code(serializer.validated_data["email"])
        return Response({"detail": "Enviamos un código nuevo."})


class PasswordResetRequestView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "password_reset_request"

    def post(self, request):
        serializer = PasswordResetRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        request_password_reset(serializer.validated_data["email"])
        return Response(
            {"detail": "Si el correo tiene una cuenta, enviamos un código."}
        )


class PasswordResetView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "password_reset"

    def post(self, request):
        serializer = PasswordResetSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        reset_password(**serializer.validated_data)
        return Response({"detail": "Contraseña actualizada. Ya puedes iniciar sesión."})


class LogoutView(APIView):
    def post(self, request):
        refresh_token = request.data.get("refresh")
        if not refresh_token:
            return Response(
                {"detail": "Se requiere el token de renovación."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        try:
            RefreshToken(refresh_token).blacklist()
        except TokenError:
            return Response(
                {"detail": "El token ya no es válido."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        return Response(status=status.HTTP_204_NO_CONTENT)


class MeView(APIView):
    permission_classes = [IsLearningParticipant]

    def get(self, request):
        return Response(UserSerializer(request.user).data)


class ProfileView(APIView):
    permission_classes = [IsLearningParticipant]

    def get(self, request):
        return Response(UserSerializer(request.user).data)

    def patch(self, request):
        serializer = ProfileUpdateSerializer(
            request.user,
            data=request.data,
            partial=True,
            context={"request": request},
        )
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(UserSerializer(user).data)


class PasswordChangeView(APIView):
    permission_classes = [IsLearningParticipant]

    def post(self, request):
        serializer = PasswordChangeSerializer(
            data=request.data,
            context={"request": request},
        )
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        # Cierra las demás sesiones: invalida todos los tokens de renovación
        # emitidos antes del cambio y entrega uno nuevo a la sesión actual.
        close_all_sessions(user)
        refresh = RefreshToken.for_user(user)
        return Response(
            {
                "detail": "Contraseña actualizada correctamente. Se cerraron tus otras sesiones.",
                "access": str(refresh.access_token),
                "refresh": str(refresh),
            }
        )


class DashboardView(APIView):
    permission_classes = [IsLearningParticipant]

    def get(self, request):
        summary = build_dashboard_summary(request.user)
        return Response(
            {
                "user": UserSerializer(request.user).data,
                **summary,
            }
        )
