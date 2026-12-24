"""Recuperación de contraseña con un código enviado al correo institucional.

Ninguna respuesta revela si el correo tiene cuenta: pedir un código siempre
termina igual y cualquier código rechazado devuelve el mismo mensaje.
"""

from datetime import timedelta

from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import check_password, make_password
from django.db import transaction
from django.utils import timezone
from rest_framework.exceptions import ValidationError

from ..models import EmailVerification, PasswordReset
from .email_verification import awaits_verification, deliver_email, new_code
from .sessions import close_all_sessions


User = get_user_model()
INVALID_CODE = "El código no es válido o ya venció."


def _participant(email):
    # Las cuentas de administración se recuperan desde su propio panel.
    user = User.objects.filter(email__iexact=email, is_staff=False).first()
    # Quien dejó el registro a medias también puede elegir otra contraseña.
    if user and (user.is_active or awaits_verification(user)):
        return user
    return None


def request_password_reset(email):
    user = _participant(email)
    if user is None:
        return
    now = timezone.now()
    cooldown = timedelta(seconds=settings.EMAIL_VERIFICATION_RESEND_SECONDS)
    if PasswordReset.objects.filter(user=user, sent_at__gt=now - cooldown).exists():
        return

    code = new_code()
    with transaction.atomic():
        PasswordReset.objects.update_or_create(
            user=user,
            defaults={
                "code_digest": make_password(code),
                "expires_at": now + timedelta(minutes=settings.EMAIL_VERIFICATION_MINUTES),
                "attempts": 0,
                "sent_at": now,
                "used_at": None,
            },
        )
        deliver_email(
            user,
            "Recupera tu contraseña de CiberSegura",
            f"Hola,\n\nTu código para elegir una contraseña nueva es: {code}\n\n"
            f"Caduca en {settings.EMAIL_VERIFICATION_MINUTES} minutos. "
            "Si no lo pediste, ignora este mensaje: tu contraseña no cambia.",
        )


def reset_password(email, code, new_password):
    accepted = False
    with transaction.atomic():
        user = _participant(email)
        reset = (
            PasswordReset.objects.select_for_update()
            .filter(
                user=user,
                used_at__isnull=True,
                expires_at__gt=timezone.now(),
                attempts__lt=settings.EMAIL_VERIFICATION_MAX_ATTEMPTS,
            )
            .first()
            if user
            else None
        )
        if reset is not None and check_password(code, reset.code_digest):
            reset.used_at = timezone.now()
            reset.save(update_fields=("used_at",))
            user.set_password(new_password)
            if not user.is_active:
                # El código llegó a su correo: vale también como verificación.
                user.is_active = True
                EmailVerification.objects.filter(user=user).update(
                    verified_at=timezone.now()
                )
            user.save(update_fields=("password", "is_active"))
            close_all_sessions(user)
            accepted = True
        elif reset is not None:
            reset.attempts += 1
            reset.save(update_fields=("attempts",))
    # Fuera de la transacción para que el intento fallido quede registrado.
    if not accepted:
        raise ValidationError({"code": [INVALID_CODE]})
