from django.db import models


class SeedRecord(models.Model):
    """Último estado que el catálogo inicial dejó en un contenido.

    Si el contenido ya no coincide con este estado, alguien lo editó en el panel y
    la carga inicial lo respeta.
    """

    key = models.CharField(max_length=200, unique=True, verbose_name="clave")
    object_id = models.BigIntegerField(verbose_name="identificador")
    state = models.JSONField(default=dict, verbose_name="estado")

    class Meta:
        verbose_name = "registro de carga inicial"
        verbose_name_plural = "registros de carga inicial"

    def __str__(self):
        return self.key
