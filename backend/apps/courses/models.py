from django.conf import settings
from django.db import models


class CourseUnit(models.Model):
    title = models.CharField(max_length=160, verbose_name="título")
    slug = models.SlugField(max_length=80, unique=True, verbose_name="identificador")
    description = models.TextField(verbose_name="descripción")
    order = models.PositiveIntegerField(default=0, verbose_name="orden")
    duration_minutes = models.PositiveIntegerField(default=10, verbose_name="duración en minutos")
    active = models.BooleanField(default=True, verbose_name="visible para participantes")

    class Meta:
        verbose_name = "curso"
        verbose_name_plural = "cursos"
        ordering = ("order", "id")

    def __str__(self):
        return self.title


class Lesson(models.Model):
    class InteractionType(models.TextChoices):
        VIDEO = "video", "Video de aprendizaje"
        GUIDED = "guided", "Puzzle de pistas"
        DECISION = "decision", "Puzzle de caminos"
        MATCHING = "matching", "Puzzle de conexiones"
        PRACTICE = "practice", "Laboratorio de respuestas"
        CLASSIFICATION = "classification", "Tablero de clasificación"
        TOOLKIT = "toolkit", "Constructor de herramientas"
        COMPLETION = "completion", "Puzzle para completar"
        SAFETY_PLAN = "safety_plan", "Puzzle de secuencia segura"

    unit = models.ForeignKey(
        CourseUnit,
        on_delete=models.CASCADE,
        related_name="lessons",
        verbose_name="curso",
    )
    title = models.CharField(max_length=160, verbose_name="título")
    summary = models.CharField(max_length=260, verbose_name="resumen")
    content = models.TextField(verbose_name="contenido")
    interaction_type = models.CharField(
        max_length=30,
        choices=InteractionType.choices,
        default=InteractionType.GUIDED,
        verbose_name="tipo",
    )
    duration_minutes = models.PositiveIntegerField(default=5, verbose_name="duración en minutos")
    interaction_prompt = models.TextField(blank=True, verbose_name="instrucción")
    interaction_config = models.JSONField(
        default=dict, blank=True,
        verbose_name="piezas y respuestas",
    )
    order = models.PositiveIntegerField(default=0, verbose_name="orden")

    class Meta:
        verbose_name = "actividad"
        verbose_name_plural = "actividades"
        ordering = ("order", "id")

    def __str__(self):
        return self.title


class CourseProgress(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="course_progress",
        verbose_name="participante",
    )
    lesson = models.ForeignKey(
        Lesson,
        on_delete=models.CASCADE,
        related_name="progress",
        verbose_name="actividad",
    )
    completed = models.BooleanField(default=False, verbose_name="completada")
    completed_at = models.DateTimeField(null=True, blank=True, verbose_name="fecha")
    interaction_response = models.JSONField(default=dict, blank=True, verbose_name="respuesta")

    class Meta:
        verbose_name = "actividad realizada"
        verbose_name_plural = "actividades realizadas"
        constraints = [
            models.UniqueConstraint(
                fields=("user", "lesson"), name="unique_progress_per_lesson"
            )
        ]

    def __str__(self):
        return f"{self.user.email or self.user} - {self.lesson}"


class ModuleQuizQuestion(models.Model):
    unit = models.ForeignKey(
        CourseUnit,
        on_delete=models.CASCADE,
        related_name="quiz_questions",
        verbose_name="curso",
    )
    text = models.TextField(verbose_name="pregunta")
    order = models.PositiveIntegerField(default=0, verbose_name="orden")
    active = models.BooleanField(default=True, verbose_name="en uso")
    module_number = models.PositiveSmallIntegerField(
        choices=((1, "Módulo 1"), (2, "Módulo 2")),
        null=True,
        blank=True,
        verbose_name="módulo que evalúa",
        help_text="Indica a quien no aprueba qué módulo le conviene repasar.",
    )

    class Meta:
        verbose_name = "pregunta del cuestionario"
        verbose_name_plural = "preguntas del cuestionario"
        ordering = ("order", "id")

    def __str__(self):
        return f"{self.unit}: {self.text}"


class ModuleQuizOption(models.Model):
    question = models.ForeignKey(
        ModuleQuizQuestion,
        on_delete=models.CASCADE,
        related_name="options",
        verbose_name="pregunta",
    )
    label = models.TextField(verbose_name="texto")
    is_correct = models.BooleanField(default=False, verbose_name="correcta")
    order = models.PositiveIntegerField(default=0, verbose_name="orden")

    class Meta:
        verbose_name = "respuesta"
        verbose_name_plural = "respuestas"
        ordering = ("order", "id")

    def __str__(self):
        return f"{self.question_id}: {self.label}"


class ModuleQuizAttempt(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="quiz_attempts",
        verbose_name="participante",
    )
    unit = models.ForeignKey(
        CourseUnit,
        on_delete=models.PROTECT,
        related_name="quiz_attempts",
        verbose_name="curso",
    )
    score_percentage = models.PositiveSmallIntegerField(verbose_name="nota (%)")
    passed = models.BooleanField(default=False, verbose_name="aprobado")
    module_scores = models.JSONField(
        default=list, blank=True, verbose_name="aciertos por módulo"
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="fecha")

    class Meta:
        verbose_name = "intento de cuestionario"
        verbose_name_plural = "intentos de cuestionario"
        ordering = ("-created_at", "-id")

    def __str__(self):
        return f"{self.user.email or self.user} - {self.unit}: {self.score_percentage} %"


class Certificate(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="certificates",
        verbose_name="participante",
    )
    unit = models.ForeignKey(
        CourseUnit,
        on_delete=models.PROTECT,
        related_name="certificates",
        verbose_name="curso",
    )
    verification_code = models.CharField(
        max_length=50, unique=True,
        verbose_name="código de verificación",
    )
    issued_at = models.DateTimeField(auto_now_add=True, verbose_name="emitido")

    class Meta:
        verbose_name = "certificado"
        verbose_name_plural = "certificados"
        constraints = [
            models.UniqueConstraint(
                fields=("user", "unit"), name="unique_certificate_per_user_unit"
            )
        ]

    def __str__(self):
        return f"{self.verification_code} - {self.user.email or self.user}"
