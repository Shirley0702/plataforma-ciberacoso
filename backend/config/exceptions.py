"""Mensajes de la API que se muestran tal cual a la persona."""

from math import ceil

from rest_framework.exceptions import Throttled
from rest_framework.views import exception_handler


def _waiting_time(seconds):
    if seconds < 60:
        return "un minuto"
    minutes = ceil(seconds / 60)
    return "una hora" if minutes >= 60 else f"{minutes} minutos"


def api_exception_handler(exc, context):
    response = exception_handler(exc, context)
    if response is not None and isinstance(exc, Throttled):
        wait = _waiting_time(exc.wait) if exc.wait else "unos minutos"
        response.data = {"detail": f"Demasiados intentos. Vuelve a probar en {wait}."}
    return response
