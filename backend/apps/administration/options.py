"""Comportamiento común de las secciones del panel."""

import csv
import json

from django import forms
from django.contrib import admin
from django.core.exceptions import PermissionDenied
from django.db import models
from django.http import HttpResponse
from django.urls import path
from django.utils import timezone


class ReadableJSONField(forms.JSONField):
    """Muestra el JSON con sangría y con tildes, no como \\u00f3."""

    def prepare_value(self, value):
        if isinstance(value, forms.fields.InvalidJSONInput) or isinstance(value, str):
            return super().prepare_value(value)
        return json.dumps(value, ensure_ascii=False, indent=2)


class PanelModelAdmin(admin.ModelAdmin):
    list_per_page = 25
    save_on_top = False
    formfield_overrides = {
        models.JSONField: {"form_class": ReadableJSONField},
        models.TextField: {"widget": forms.Textarea(attrs={"rows": 4})},
    }

    def changelist_view(self, request, extra_context=None):
        title = self.opts.verbose_name_plural
        return super().changelist_view(
            request,
            {"title": title[:1].upper() + title[1:], **(extra_context or {})},
        )


class ConsultOnlyAdmin(PanelModelAdmin):
    """Resultados de los participantes: se consultan, no se alteran a mano."""

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False


class ConsultOnlyInline(admin.TabularInline):
    extra = 0
    can_delete = False

    def has_add_permission(self, request, obj=None):
        return False

    def has_change_permission(self, request, obj=None):
        return False


@admin.display(description="participante", ordering="user__email")
def participant(item):
    """Identifica a la persona por su correo: el usuario interno lleva un código sin significado."""
    return item.user.email or item.user.username


def participant_code(user_id):
    """Código que sustituye al nombre y al correo en listas y descargas."""
    return f"P-{user_id:05d}"


def _csv_value(value):
    """Texto listo para Excel: una celda nunca puede ejecutarse como fórmula."""
    if value is None:
        return ""
    if isinstance(value, float):
        return f"{value:.4f}".rstrip("0").rstrip(".").replace(".", ",")
    if hasattr(value, "tzinfo"):
        return timezone.localtime(value).strftime("%Y-%m-%d %H:%M")
    text = str(value)
    return f"'{text}" if text.startswith(("=", "+", "-", "@", "\t", "\r")) else text


class ExportableAdmin(PanelModelAdmin):
    """Añade «Descargar»: los registros de la lista, con sus filtros, en CSV.

    Los participantes salen con su código, nunca con el nombre o el correo.
    """

    exportable = True
    export_name = ""

    def export_table(self, queryset):
        """Devuelve los encabezados y las filas de la descarga."""
        raise NotImplementedError

    def get_urls(self):
        info = (self.opts.app_label, self.opts.model_name)
        return [
            path(
                "descargar/",
                self.admin_site.admin_view(self.export_view),
                name="{}_{}_export".format(*info),
            ),
            *super().get_urls(),
        ]

    def export_view(self, request):
        if not self.has_view_or_change_permission(request):
            raise PermissionDenied
        queryset = self.get_changelist_instance(request).get_queryset(request)
        headers, rows = self.export_table(queryset)
        response = HttpResponse(content_type="text/csv; charset=utf-8")
        date = timezone.localdate().isoformat()
        response["Content-Disposition"] = (
            f'attachment; filename="{self.export_name}-{date}.csv"'
        )
        # Marca de orden y punto y coma: Excel en español lo abre en columnas y con tildes.
        response.write("\ufeff")
        writer = csv.writer(response, delimiter=";")
        writer.writerow(headers)
        for row in rows:
            writer.writerow([_csv_value(value) for value in row])
        return response
