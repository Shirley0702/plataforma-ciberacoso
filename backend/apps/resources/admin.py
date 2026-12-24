from django import forms
from django.contrib import admin
from django.db import models

from apps.administration.options import PanelModelAdmin

from .models import OrientationResource


@admin.register(OrientationResource)
class OrientationResourceAdmin(PanelModelAdmin):
    formfield_overrides = {
        **PanelModelAdmin.formfield_overrides,
        models.URLField: {"widget": forms.URLInput},
    }
    list_display = ("name", "country", "phone", "for_emergencies", "active")
    list_filter = ("country", "emergency", "active")
    fields = (
        "name",
        "description",
        ("phone", "url"),
        ("country", "order"),
        "emergency",
        "active",
    )
    list_editable = ("active",)
    search_fields = ("name", "description")

    @admin.display(description="emergencia", ordering="emergency")
    def for_emergencies(self, resource):
        # Que un recurso no sea de emergencia no es un error: sin la marca roja.
        return "Sí" if resource.emergency else "—"
