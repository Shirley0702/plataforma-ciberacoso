from django.conf import settings
from django.contrib import admin, messages
from django.db.models import Q
from django.shortcuts import redirect
from django.template.response import TemplateResponse
from django.urls import path, reverse

from .menu import build_menu


SEARCH_LIMIT = 8


class PanelSite(admin.AdminSite):
    site_header = "CiberSegura - Administración"
    site_title = "CiberSegura"
    index_title = "Inicio"
    login_template = "cibersegura_admin/login.html"
    index_template = "cibersegura_admin/index.html"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.site_url = settings.FRONTEND_URL

    def each_context(self, request):
        context = super().each_context(request)
        if context["has_permission"]:
            context["panel_menu"] = build_menu(self, request)
        return context

    def get_urls(self):
        return [
            path("buscar/", self.admin_view(self.search_view), name="search"),
            *super().get_urls(),
        ]

    def index(self, request, extra_context=None):
        from .dashboard import build_dashboard

        # Las cifras resumen datos de participantes: solo para quien puede verlos.
        dashboard = build_dashboard() if self._can_view(request, "users", "Participant") else None
        return super().index(request, {"dashboard": dashboard, **(extra_context or {})})

    def password_change_done(self, request, extra_context=None):
        messages.success(request, "Contraseña actualizada.")
        return redirect("admin:index")

    def logout(self, request, extra_context=None):
        response = super().logout(request, extra_context)
        if request.method != "POST":
            return response
        # Se vuelve al acceso, que confirma el cierre, en lugar de una página intermedia.
        return redirect(f"{reverse('admin:login')}?salida=1")

    def _can_view(self, request, app_label, model_name):
        from django.apps import apps

        model_admin = self._registry.get(apps.get_model(app_label, model_name))
        return bool(model_admin and model_admin.has_view_or_change_permission(request))

    def search_view(self, request):
        from apps.courses.models import CourseUnit, Lesson
        from apps.resources.models import OrientationResource
        from apps.users.models import Participant

        query = request.GET.get("q", "").strip()
        groups = []

        def add(name, icon, app_label, model_name, queryset, describe):
            if not self._can_view(request, app_label, model_name):
                return
            results = [describe(item) for item in queryset[:SEARCH_LIMIT]]
            if results:
                groups.append({"name": name, "icon": icon, "results": results})

        def change_url(view_name, pk):
            return reverse(f"admin:{view_name}_change", args=[pk])

        if query:
            add(
                "Participantes",
                "people",
                "users",
                "Participant",
                Participant.objects.filter(
                    Q(profile__full_name__icontains=query)
                    | Q(email__icontains=query)
                    | Q(username__icontains=query)
                )
                .select_related("profile")
                .order_by("profile__full_name", "id"),
                lambda user: {
                    "title": getattr(getattr(user, "profile", None), "full_name", "")
                    or user.username,
                    "detail": user.email,
                    "url": change_url("users_participant", user.pk),
                },
            )
            add(
                "Cursos",
                "book",
                "courses",
                "CourseUnit",
                CourseUnit.objects.filter(
                    Q(title__icontains=query) | Q(description__icontains=query)
                ),
                lambda unit: {
                    "title": unit.title,
                    "detail": unit.description,
                    "url": change_url("courses_courseunit", unit.pk),
                },
            )
            add(
                "Actividades",
                "piece",
                "courses",
                "CourseUnit",
                Lesson.objects.filter(
                    Q(title__icontains=query) | Q(summary__icontains=query)
                )
                .select_related("unit")
                .order_by("unit__order", "order"),
                lambda lesson: {
                    "title": lesson.title,
                    "detail": lesson.unit.title,
                    "url": f"{change_url('courses_courseunit', lesson.unit_id)}#actividad-{lesson.pk}",
                },
            )
            add(
                "Recursos de apoyo",
                "heart",
                "resources",
                "OrientationResource",
                OrientationResource.objects.filter(
                    Q(name__icontains=query) | Q(description__icontains=query)
                ),
                lambda resource: {
                    "title": resource.name,
                    "detail": resource.phone or resource.description,
                    "url": change_url("resources_orientationresource", resource.pk),
                },
            )
        return TemplateResponse(
            request,
            "cibersegura_admin/search.html",
            {
                **self.each_context(request),
                "title": "Buscar",
                "query": query,
                "groups": groups,
            },
        )
