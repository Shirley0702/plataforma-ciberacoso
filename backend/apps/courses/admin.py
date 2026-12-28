from django import forms
from django.contrib import admin
from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Count, Q

from apps.administration.options import (
    ConsultOnlyAdmin,
    ExportableAdmin,
    PanelModelAdmin,
    ReadableJSONField,
    participant,
    participant_code,
)

from .models import (
    Certificate,
    CourseProgress,
    CourseUnit,
    Lesson,
    ModuleQuizAttempt,
    ModuleQuizOption,
    ModuleQuizQuestion,
)


class LessonInline(admin.StackedInline):
    model = Lesson
    extra = 0
    formfield_overrides = PanelModelAdmin.formfield_overrides
    fieldsets = (
        (
            None,
            {
                "fields": (
                    "title",
                    "summary",
                    ("interaction_type", "duration_minutes", "order"),
                    "content",
                    "interaction_prompt",
                )
            },
        ),
        (
            "Configuración avanzada",
            {
                "classes": ("collapse",),
                "description": (
                    "Define las piezas del puzzle y cuáles son correctas. "
                    "Un cambio equivocado puede impedir que la actividad funcione."
                ),
                "fields": ("interaction_config",),
            },
        ),
    )

    def formfield_for_dbfield(self, db_field, request, **kwargs):
        field = super().formfield_for_dbfield(db_field, request, **kwargs)
        if db_field.name == "summary":
            field.widget = forms.Textarea(attrs={"rows": 2, "maxlength": 260})
        if isinstance(field, ReadableJSONField):
            field.widget.attrs.update({"rows": 14, "class": "code", "spellcheck": "false"})
        return field


class QuizOptionFormSet(forms.BaseInlineFormSet):
    def clean(self):
        super().clean()
        if any(self.errors):
            return
        options = [
            form.cleaned_data
            for form in self.forms
            if form.cleaned_data and not form.cleaned_data.get("DELETE")
        ]
        if len(options) < 2:
            raise ValidationError("Escribe al menos dos respuestas.")
        if sum(option["is_correct"] for option in options) != 1:
            raise ValidationError("Marca una sola respuesta como correcta.")


class QuizOptionInline(admin.TabularInline):
    model = ModuleQuizOption
    formset = QuizOptionFormSet
    extra = 0
    formfield_overrides = {models.TextField: {"widget": forms.Textarea(attrs={"rows": 2})}}


@admin.register(CourseUnit)
class CourseUnitAdmin(PanelModelAdmin):
    change_form_template = "cibersegura_admin/course_form.html"
    list_display = ("title", "order", "duration_minutes", "lesson_total", "active")
    list_editable = ("order", "active")
    fields = ("title", "description", ("duration_minutes", "order"), "active", "slug")
    inlines = (LessonInline,)

    def changeform_view(self, request, object_id=None, form_url="", extra_context=None):
        # Al guardar se sigue en el mismo curso, para continuar con otra actividad.
        return super().changeform_view(
            request, object_id, form_url, {"stay_on_save": True, **(extra_context or {})}
        )

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(lesson_total=Count("lessons"))

    @admin.display(description="actividades", ordering="lesson_total")
    def lesson_total(self, unit):
        return unit.lesson_total

    def get_readonly_fields(self, request, obj=None):
        # El identificador enlaza el curso con sus colores, íconos y certificados.
        return ("slug",) if obj else ()


@admin.register(CourseProgress)
class CourseProgressAdmin(ConsultOnlyAdmin):
    list_display = (participant, "lesson", "course", "completed", "completed_at")
    list_filter = ("completed", "lesson__unit")
    list_select_related = ("user", "lesson__unit")
    search_fields = ("user__username", "user__email", "user__profile__full_name", "lesson__title")
    ordering = ("-completed_at", "-id")

    @admin.display(description="curso", ordering="lesson__unit__order")
    def course(self, progress):
        return progress.lesson.unit


@admin.register(ModuleQuizQuestion)
class ModuleQuizQuestionAdmin(PanelModelAdmin):
    list_display = ("text", "unit", "module_number", "order", "active")
    list_filter = ("unit", "active")
    list_select_related = ("unit",)
    search_fields = ("text",)
    ordering = ("unit__order", "order", "id")
    fields = ("text", "unit", ("module_number", "order", "active"))
    inlines = (QuizOptionInline,)


class StuckQuizFilter(admin.SimpleListFilter):
    title = "situación"
    parameter_name = "situacion"

    def lookups(self, request, model_admin):
        return (("sin-aprobar", "Intentos agotados sin aprobar"),)

    def queryset(self, request, queryset):
        if self.value() != "sin-aprobar":
            return queryset
        from apps.administration.dashboard import stuck_quizzes

        condition = Q(pk__in=[])
        for user_id, unit_id in stuck_quizzes():
            condition |= Q(user_id=user_id, unit_id=unit_id)
        return queryset.filter(condition)


@admin.register(ModuleQuizAttempt)
class ModuleQuizAttemptAdmin(ConsultOnlyAdmin, ExportableAdmin):
    export_name = "cuestionarios"
    list_display = (participant, "unit", "score_percentage", "passed", "created_at")
    list_filter = (StuckQuizFilter, "passed", "unit")
    list_select_related = ("user", "unit")
    search_fields = ("user__username", "user__email", "user__profile__full_name")

    def export_table(self, queryset):
        headers = ["Participante", "Curso", "Nota (%)", "Aprobado", "Fecha"]
        rows = (
            [
                participant_code(item.user_id),
                item.unit.title,
                item.score_percentage,
                "Sí" if item.passed else "No",
                item.created_at,
            ]
            for item in queryset.select_related("unit")
        )
        return headers, rows


@admin.register(Certificate)
class CertificateAdmin(ConsultOnlyAdmin):
    list_display = ("verification_code", participant, "unit", "issued_at")
    list_filter = ("unit",)
    list_select_related = ("user", "unit")
    search_fields = (
        "verification_code",
        "user__username",
        "user__email",
        "user__profile__full_name",
    )
    ordering = ("-issued_at",)
