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
    list_display = ("name", "country", "phone", "emergency", "active")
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
