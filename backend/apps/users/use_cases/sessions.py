"""Cierre de las sesiones abiertas de una cuenta."""

from rest_framework_simplejwt.token_blacklist.models import (
    BlacklistedToken,
    OutstandingToken,
)


def close_all_sessions(user):
    """Invalida todos los tokens de renovación emitidos hasta ahora."""
    for token in OutstandingToken.objects.filter(user=user):
        BlacklistedToken.objects.get_or_create(token=token)
