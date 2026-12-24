"""Comportamiento común de las secciones del panel."""

import json

from django import forms
from django.contrib import admin
from django.db import models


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
