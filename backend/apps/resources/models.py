from django.db import models


class OrientationResource(models.Model):
    name = models.CharField(max_length=160, verbose_name="nombre")
    description = models.TextField(verbose_name="descripción")
    url = models.URLField(blank=True, verbose_name="enlace")
    phone = models.CharField(max_length=40, blank=True, verbose_name="teléfono")
    country = models.CharField(max_length=80, default="Ecuador", verbose_name="país")
    emergency = models.BooleanField(default=False, verbose_name="emergencia")
    active = models.BooleanField(default=True, verbose_name="visible para participantes")
    order = models.PositiveIntegerField(default=0, verbose_name="orden")

    class Meta:
        verbose_name = "recurso de apoyo"
        verbose_name_plural = "recursos de apoyo"
        ordering = ("-emergency", "order", "id")

    def __str__(self):
        return self.name
