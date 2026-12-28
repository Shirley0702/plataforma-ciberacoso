from django.contrib import admin

from apps.administration.options import ExportableAdmin, participant, participant_code

from .models import TextReview


@admin.register(TextReview)
class TextReviewAdmin(ExportableAdmin):
    export_name = "orientacion-privada"
    list_display = (
        participant,
        "classification",
        "attention_level",
        "recommended_unit",
        "created_at",
    )
    list_select_related = ("user", "recommended_unit")
    list_filter = ("classification", "attention_level", "created_at")
    search_fields = ("user__username", "user__email")
    readonly_fields = (
        "user",
        "diagnostic_result",
        "recommended_unit",
        "classification",
        "attention_score",
        "attention_level",
        "context_signals",
        "model_version",
        "character_count",
        "created_at",
    )

    def export_table(self, queryset):
        headers = [
            "Participante",
            "Fecha",
            "Clasificación",
            "Nivel de atención",
            "Puntaje",
            "Caracteres",
            "Versión del modelo",
        ]
        rows = (
            [
                participant_code(item.user_id),
                item.created_at,
                item.get_classification_display(),
                item.get_attention_level_display(),
                item.attention_score,
                item.character_count,
                item.model_version,
            ]
            for item in queryset
        )
        return headers, rows

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

