from django.conf import settings
from django.db import models


class TextReview(models.Model):
    class Classification(models.TextChoices):
        NO_CLEAR_SIGNALS = "no_clear_signals", "Sin señales claras"
        NEEDS_ATTENTION = "needs_attention", "Requiere atención"

    class AttentionLevel(models.TextChoices):
        LOW = "low", "Baja"
        MODERATE = "moderate", "Moderada"
        HIGH = "high", "Alta"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="text_reviews",
        verbose_name="participante",
    )
    diagnostic_result = models.ForeignKey(
        "diagnostics.DiagnosticResult",
        on_delete=models.SET_NULL,
        null=True,
        related_name="text_reviews",
        verbose_name="evaluación",
    )
    recommended_unit = models.ForeignKey(
        "courses.CourseUnit",
        on_delete=models.SET_NULL,
        null=True,
        related_name="text_reviews",
        verbose_name="curso recomendado",
    )
    classification = models.CharField(
        max_length=30,
        choices=Classification.choices,
        verbose_name="clasificación",
    )
    attention_score = models.FloatField(verbose_name="puntaje de atención")
    attention_level = models.CharField(
        max_length=20,
        choices=AttentionLevel.choices,
        verbose_name="nivel de atención",
    )
    model_version = models.CharField(max_length=80, verbose_name="versión del modelo")
    character_count = models.PositiveIntegerField(verbose_name="caracteres")
    context_signals = models.JSONField(default=list, blank=True, verbose_name="señales")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="fecha")

    class Meta:
        verbose_name = "revisión de orientación privada"
        verbose_name_plural = "revisiones de orientación privada"
        ordering = ("-created_at", "-id")

    def __str__(self):
        return f"Revisión {self.pk} - {self.user.email or self.user}"

