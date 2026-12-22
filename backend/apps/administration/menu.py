"""Menú del panel: las secciones se agrupan por tarea, no por tabla."""

from django.apps import apps
from django.urls import reverse


# (grupo, [(ícono, nombre, [(pestaña, modelo)], [modelos relacionados])])
MENU = (
    (
        "Personas",
        (
            ("people", "Participantes", (("Participantes", "users.Participant"),), ()),
            ("shield", "Administradores", (("Administradores", "users.Administrator"),), ()),
        ),
    ),
    (
        "Contenido",
        (
            (
                "book",
                "Cursos",
                (
                    ("Cursos", "courses.CourseUnit"),
                    ("Preguntas del cuestionario", "courses.ModuleQuizQuestion"),
                ),
                (),
            ),
            (
                "quiz",
                "Evaluación inicial",
                (("Evaluación inicial", "diagnostics.DiagnosticQuestion"),),
                (),
            ),
            (
                "heart",
                "Recursos de apoyo",
                (("Recursos de apoyo", "resources.OrientationResource"),),
                (),
            ),
        ),
    ),
    (
        "Resultados",
        (
            (
                "award",
                "Avance y certificados",
                (
                    ("Evaluaciones", "diagnostics.DiagnosticAttempt"),
                    ("Actividades", "courses.CourseProgress"),
                    ("Cuestionarios", "courses.ModuleQuizAttempt"),
                    ("Certificados", "courses.Certificate"),
                ),
                ("diagnostics.DiagnosticAnswer", "diagnostics.DiagnosticResult"),
            ),
            (
                "lock",
                "Orientación privada",
                (("Orientación privada", "text_review.TextReview"),),
                (),
            ),
            (
                "chat",
                "Opiniones",
                (("Opiniones", "product_validation.ParticipantFeedback"),),
                (),
            ),
            (
                "gauge",
                "Calidad de la tesis",
                (("Calidad de la tesis", "product_validation.QualityAssessment"),),
                (),
            ),
        ),
    ),
)


def build_menu(site, request):
    """Devuelve los grupos visibles para la cuenta y la sección abierta."""
    match = request.resolver_match
    current_url = match.url_name if match and match.app_name == "admin" else ""
    groups = []
    current = None

    def matches(model):
        return bool(current_url) and current_url.startswith(
            f"{model._meta.app_label}_{model._meta.model_name}_"
        )

    for group_name, sections in MENU:
        visible = []
        for icon, name, tab_specs, related in sections:
            tabs = []
            for tab_name, label in tab_specs:
                model = apps.get_model(label)
                model_admin = site._registry.get(model)
                if model_admin is None or not model_admin.has_view_or_change_permission(request):
                    continue
                options = model._meta
                tabs.append(
                    {
                        "name": tab_name,
                        "url": reverse(
                            f"admin:{options.app_label}_{options.model_name}_changelist",
                            current_app=site.name,
                        ),
                        "current": matches(model),
                    }
                )
            if not tabs:
                continue
            section = {
                "icon": icon,
                "name": name,
                "group": group_name,
                "url": tabs[0]["url"],
                "tabs": tabs if len(tabs) > 1 else [],
                "current": any(tab["current"] for tab in tabs)
                or any(matches(apps.get_model(label)) for label in related),
            }
            if section["current"]:
                current = section
            visible.append(section)
        if visible:
            groups.append({"name": group_name, "sections": visible})
    return {"groups": groups, "current": current, "is_home": current_url == "index"}
