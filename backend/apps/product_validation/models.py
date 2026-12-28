from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


RATING_VALIDATORS = [MinValueValidator(1), MaxValueValidator(5)]


class ParticipantFeedback(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="product_feedback",
        verbose_name="participante",
    )
    app_version = models.CharField(max_length=40, verbose_name="versión")
    ease_of_use = models.PositiveSmallIntegerField(
        validators=RATING_VALIDATORS,
        verbose_name="facilidad",
    )
    content_clarity = models.PositiveSmallIntegerField(
        validators=RATING_VALIDATORS,
        verbose_name="claridad",
    )
    educational_usefulness = models.PositiveSmallIntegerField(
        validators=RATING_VALIDATORS,
        verbose_name="utilidad",
    )
    satisfaction = models.PositiveSmallIntegerField(
        validators=RATING_VALIDATORS,
        verbose_name="satisfacción",
    )
    accessibility = models.PositiveSmallIntegerField(
        validators=RATING_VALIDATORS,
        verbose_name="accesibilidad",
    )
    # Vacías en las opiniones guardadas antes de que existieran estas dos preguntas.
    results_understanding = models.PositiveSmallIntegerField(
        validators=RATING_VALIDATORS,
        null=True,
        verbose_name="comprensión de resultados",
    )
    recommendation_relevance = models.PositiveSmallIntegerField(
        validators=RATING_VALIDATORS,
        null=True,
        verbose_name="pertinencia de recomendaciones",
    )
    open_comment = models.TextField(blank=True, max_length=1000, verbose_name="comentario")
    informed_consent = models.BooleanField(default=False, verbose_name="consentimiento informado")
    submitted_at = models.DateTimeField(auto_now_add=True, verbose_name="enviada")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="actualizada")

    class Meta:
        verbose_name = "opinión"
        verbose_name_plural = "opiniones"
        ordering = ("-updated_at", "-id")
        constraints = [
            models.UniqueConstraint(
                fields=("user", "app_version"),
                name="unique_feedback_per_user_and_version",
            )
        ]

    def __str__(self):
        return f"{self.user.email or self.user} - {self.app_version}"


class QualityAssessment(models.Model):
    class Characteristic(models.TextChoices):
        FUNCTIONAL_SUITABILITY = "functional_suitability", "Adecuación funcional"
        PERFORMANCE_EFFICIENCY = "performance_efficiency", "Eficiencia de desempeño"
        COMPATIBILITY = "compatibility", "Compatibilidad"
        INTERACTION_CAPABILITY = "interaction_capability", "Capacidad de interacción"
        RELIABILITY = "reliability", "Fiabilidad"
        SECURITY = "security", "Seguridad"
        MAINTAINABILITY = "maintainability", "Mantenibilidad"
        FLEXIBILITY = "flexibility", "Flexibilidad"
        SAFETY = "safety", "Protección ante riesgos"

    class Result(models.TextChoices):
        PASSED = "passed", "Cumple"
        PARTIAL = "partial", "Cumple parcialmente"
        FAILED = "failed", "No cumple"
        NOT_APPLICABLE = "not_applicable", "No aplica"

    app_version = models.CharField(max_length=40, verbose_name="versión")
    characteristic = models.CharField(
        max_length=40, choices=Characteristic.choices,
        verbose_name="característica",
    )
    criterion = models.CharField(max_length=240, verbose_name="criterio")
    result = models.CharField(max_length=20, choices=Result.choices, verbose_name="resultado")
    evidence = models.TextField(
        help_text="Referencia verificable: prueba, informe, captura, métrica o incidencia.",
        verbose_name="evidencia",
    )
    evaluator = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="quality_assessments",
        verbose_name="evaluador",
    )
    assessed_at = models.DateTimeField(auto_now_add=True, verbose_name="fecha")

    class Meta:
        verbose_name = "criterio de calidad"
        verbose_name_plural = "criterios de calidad"
        ordering = ("app_version", "characteristic", "criterion")
        constraints = [
            models.UniqueConstraint(
                fields=("app_version", "characteristic", "criterion"),
                name="unique_quality_criterion_per_version",
            )
        ]

    def __str__(self):
        return f"{self.app_version} - {self.get_characteristic_display()}"
