import statistics

from django.contrib import admin

from apps.administration.dashboard import RATINGS, low_rating_filter
from apps.administration.options import ExportableAdmin, PanelModelAdmin, participant_code

from .models import ParticipantFeedback, QualityAssessment


def rating_statistics(queryset):
    """Promedio, mediana y desviación estándar de cada pregunta de la encuesta."""
    answers = list(queryset.values(*(field for _, field in RATINGS)))
    metrics = []
    for name, field in RATINGS:
        values = [answer[field] for answer in answers if answer[field] is not None]
        metrics.append(
            {
                "name": name,
                "average": statistics.fmean(values) if values else None,
                "median": statistics.median(values) if values else None,
                "deviation": statistics.stdev(values) if len(values) > 1 else None,
            }
        )
    return metrics


class LowRatingFilter(admin.SimpleListFilter):
    title = "nota"
    parameter_name = "nota"

    def lookups(self, request, model_admin):
        return (("baja", "Con alguna nota de 1 o 2"),)

    def queryset(self, request, queryset):
        return queryset.filter(low_rating_filter()) if self.value() == "baja" else queryset


@admin.register(ParticipantFeedback)
class ParticipantFeedbackAdmin(ExportableAdmin):
    export_name = "opiniones"
    change_list_template = "admin/product_validation/participantfeedback/change_list.html"
    list_display = (
        "code",
        "app_version",
        "ease_of_use",
        "content_clarity",
        "educational_usefulness",
        "satisfaction",
        "accessibility",
        "results_understanding",
        "recommendation_relevance",
        "updated_at",
    )
    list_filter = (LowRatingFilter, "app_version", "submitted_at")
    readonly_fields = (
        "user",
        "app_version",
        "ease_of_use",
        "content_clarity",
        "educational_usefulness",
        "satisfaction",
        "accessibility",
        "results_understanding",
        "recommendation_relevance",
        "open_comment",
        "informed_consent",
        "submitted_at",
        "updated_at",
    )

    @admin.display(description="Participante")
    def code(self, obj):
        return participant_code(obj.user_id)

    def export_table(self, queryset):
        headers = [
            "Participante",
            "Versión",
            *(name for name, _ in RATINGS),
            "Comentario",
            "Fecha",
        ]
        rows = (
            [
                participant_code(item.user_id),
                item.app_version,
                *(getattr(item, field) for _, field in RATINGS),
                item.open_comment,
                item.updated_at,
            ]
            for item in queryset
        )
        return headers, rows

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False

    def changelist_view(self, request, extra_context=None):
        extra_context = {
            **(extra_context or {}),
            "validation_metrics": rating_statistics(self.get_queryset(request)),
        }
        return super().changelist_view(request, extra_context=extra_context)


@admin.register(QualityAssessment)
class QualityAssessmentAdmin(PanelModelAdmin):
    list_display = (
        "app_version",
        "characteristic",
        "criterion",
        "result",
        "evaluator",
        "assessed_at",
    )
    list_filter = ("app_version", "characteristic", "result")
    search_fields = ("criterion", "evidence")
    readonly_fields = ("evaluator", "assessed_at")

    def save_model(self, request, obj, form, change):
        if not obj.evaluator_id:
            obj.evaluator = request.user
        super().save_model(request, obj, form, change)
