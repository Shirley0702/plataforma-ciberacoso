from django import forms
from django.contrib import admin
from django.db import models

from apps.administration.options import (
    ConsultOnlyAdmin,
    ConsultOnlyInline,
    ExportableAdmin,
    PanelModelAdmin,
    participant,
    participant_code,
)

from .models import (
    DiagnosticAnswer,
    DiagnosticAttempt,
    DiagnosticDimension,
    DiagnosticOption,
    DiagnosticQuestion,
    DiagnosticResult,
)
from .use_cases.preparation import LEVEL_LABELS


class DiagnosticOptionInline(admin.TabularInline):
    model = DiagnosticOption
    extra = 0
    formfield_overrides = {models.TextField: {"widget": forms.Textarea(attrs={"rows": 2})}}


@admin.register(DiagnosticQuestion)
class DiagnosticQuestionAdmin(PanelModelAdmin):
    list_display = ("text", "dimension", "primary_unit", "order", "active")
    list_filter = ("dimension", "primary_unit", "active")
    list_editable = ("order", "active")
    list_select_related = ("primary_unit",)
    search_fields = ("text",)
    fields = ("text", ("dimension", "primary_unit"), ("order", "active"))
    inlines = (DiagnosticOptionInline,)


class DiagnosticResultInline(ConsultOnlyInline):
    model = DiagnosticResult
    fields = ("suggested_unit", "maximum_score", "scoring_version", "created_at")
    readonly_fields = fields


class DiagnosticAnswerInline(ConsultOnlyInline):
    model = DiagnosticAnswer
    fields = ("question", "answer")
    readonly_fields = fields

    def get_queryset(self, request):
        return super().get_queryset(request).select_related("question", "option")

    @admin.display(description="respuesta")
    def answer(self, item):
        return item.option.label


@admin.register(DiagnosticAttempt)
class DiagnosticAttemptAdmin(ConsultOnlyAdmin, ExportableAdmin):
    export_name = "evaluaciones"
    list_display = (participant, "suggested_unit", "completed_at")
    list_filter = ("result__suggested_unit",)
    list_select_related = ("user", "result__suggested_unit")
    search_fields = ("user__username", "user__email", "user__profile__full_name")
    ordering = ("-created_at",)
    inlines = (DiagnosticResultInline, DiagnosticAnswerInline)

    @admin.display(description="curso sugerido", ordering="result__suggested_unit__order")
    def suggested_unit(self, attempt):
        result = getattr(attempt, "result", None)
        return result.suggested_unit if result else None

    def export_table(self, queryset):
        """Una fila por evaluación: nivel, dimensiones y valor (0-3) de cada respuesta."""
        questions = list(
            DiagnosticQuestion.objects.exclude(dimension="")
            .filter(diagnosticanswer__attempt__in=queryset)
            .distinct()
        )
        headers = [
            "Participante",
            "Fecha",
            "Curso sugerido",
            "Nivel",
            "Preparación (%)",
            *(f"{label} (%)" for label in DiagnosticDimension.labels),
            *(
                f"P{question.order} {question.get_dimension_display()} (0-3)"
                for question in questions
            ),
        ]
        attempts = queryset.select_related("result__suggested_unit").prefetch_related(
            "answers__option"
        )
        return headers, [self._export_row(attempt, questions) for attempt in attempts]

    @staticmethod
    def _export_row(attempt, questions):
        result = getattr(attempt, "result", None)
        preparation = (result.profile.get("preparation") if result else None) or {}
        percentages = {
            item["key"]: item["percentage"] for item in preparation.get("dimensions", [])
        }
        weights = {answer.question_id: answer.option.weight for answer in attempt.answers.all()}
        return [
            participant_code(attempt.user_id),
            attempt.completed_at,
            result.suggested_unit if result else None,
            LEVEL_LABELS.get(preparation.get("level")),
            preparation.get("percentage"),
            *(percentages.get(key) for key in DiagnosticDimension.values),
            *(weights.get(question.pk) for question in questions),
        ]


@admin.register(DiagnosticAnswer)
class DiagnosticAnswerAdmin(ConsultOnlyAdmin):
    list_display = ("question", "option", "attempt")
    list_select_related = ("question", "option", "attempt__user")


@admin.register(DiagnosticResult)
class DiagnosticResultAdmin(ConsultOnlyAdmin):
    list_display = ("attempt", "suggested_unit", "scoring_version", "created_at")
    list_filter = ("scoring_version",)
    list_select_related = ("attempt__user", "suggested_unit")
