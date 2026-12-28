from django.conf import settings
from django.db import models


class DiagnosticDimension(models.TextChoices):
    """Lo que mide el instrumento de orientación preventiva."""

    WARNING_SIGNS = "warning_signs", "Señales de alerta"
    ONLINE_COEXISTENCE = "online_coexistence", "Convivencia digital"
    PRIVACY = "privacy", "Privacidad"
    HELP_SEEKING = "help_seeking", "Búsqueda de ayuda"
    EXPOSURE = "exposure", "Exposición en redes"
    OWN_CONDUCT = "own_conduct", "Conducta hacia otras personas"


class DiagnosticQuestion(models.Model):
    text = models.TextField(verbose_name="situación")
    dimension = models.CharField(
        max_length=30,
        choices=DiagnosticDimension.choices,
        blank=True,
        default="",
        verbose_name="dimensión",
    )
    primary_unit = models.ForeignKey(
        "courses.CourseUnit",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="diagnostic_questions",
        verbose_name="curso relacionado",
    )
    order = models.PositiveIntegerField(default=0, verbose_name="orden")
    active = models.BooleanField(default=True, verbose_name="en uso")

    class Meta:
        verbose_name = "situación"
        verbose_name_plural = "situaciones de la evaluación inicial"
        ordering = ("order", "id")

    def __str__(self):
        return self.text


class DiagnosticOption(models.Model):
    question = models.ForeignKey(
        DiagnosticQuestion,
        on_delete=models.CASCADE,
        related_name="options",
        verbose_name="situación",
    )
    label = models.TextField(verbose_name="texto")
    destination_unit = models.ForeignKey(
        "courses.CourseUnit",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="diagnostic_options",
        verbose_name="curso que recomienda",
    )
    weight = models.PositiveSmallIntegerField(default=0, verbose_name="puntaje")
    order = models.PositiveIntegerField(default=0, verbose_name="orden")

    class Meta:
        verbose_name = "respuesta"
        verbose_name_plural = "respuestas"
        ordering = ("order", "id")

    def __str__(self):
        return f"{self.question_id}: {self.label}"


class DiagnosticAttempt(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="diagnostic_attempts",
        verbose_name="participante",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="inicio")
    completed_at = models.DateTimeField(null=True, blank=True, verbose_name="completada")

    class Meta:
        verbose_name = "evaluación realizada"
        verbose_name_plural = "evaluaciones realizadas"

    def __str__(self):
        return f"Evaluación de {self.user.email or self.user}"


class DiagnosticAnswer(models.Model):
    attempt = models.ForeignKey(
        DiagnosticAttempt,
        on_delete=models.CASCADE,
        related_name="answers",
        verbose_name="evaluación",
    )
    question = models.ForeignKey(
        DiagnosticQuestion,
        on_delete=models.PROTECT,
        verbose_name="situación",
    )
    option = models.ForeignKey(DiagnosticOption, on_delete=models.PROTECT, verbose_name="respuesta")

    class Meta:
        verbose_name = "respuesta de evaluación"
        verbose_name_plural = "respuestas de evaluación"
        constraints = [
            models.UniqueConstraint(
                fields=("attempt", "question"), name="unique_answer_per_question"
            )
        ]

    def __str__(self):
        return f"{self.question}: {self.option.label}"


class DiagnosticResult(models.Model):
    attempt = models.OneToOneField(
        DiagnosticAttempt,
        on_delete=models.CASCADE,
        related_name="result",
        verbose_name="evaluación",
    )
    scores = models.JSONField(default=dict, verbose_name="puntajes")
    profile = models.JSONField(default=dict, verbose_name="perfil")
    suggested_unit = models.ForeignKey(
        "courses.CourseUnit",
        on_delete=models.PROTECT,
        related_name="diagnostic_results",
        verbose_name="curso sugerido",
    )
    maximum_score = models.PositiveIntegerField(default=0, verbose_name="puntaje máximo")
    scoring_version = models.CharField(
        max_length=40, default="multidimensional-profile-v2",
        verbose_name="versión del cálculo",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="fecha")

    class Meta:
        verbose_name = "resultado de evaluación"
        verbose_name_plural = "resultados de evaluación"

    def __str__(self):
        return f"{self.attempt.user}: {self.suggested_unit}"
