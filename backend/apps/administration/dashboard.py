"""Cifras de la portada del panel."""

from django.conf import settings
from django.contrib.auth import get_user_model
from django.db.models import Avg, Count, Q
from django.urls import reverse

from apps.courses.models import Certificate, CourseProgress, CourseUnit, ModuleQuizAttempt
from apps.diagnostics.models import DiagnosticResult
from apps.product_validation.models import ParticipantFeedback


RATINGS = (
    ("Facilidad", "ease_of_use"),
    ("Claridad", "content_clarity"),
    ("Utilidad", "educational_usefulness"),
    ("Satisfacción", "satisfaction"),
    ("Accesibilidad", "accessibility"),
    ("Resultados", "results_understanding"),
    ("Recomendaciones", "recommendation_relevance"),
)
LOW_RATING = 2


def unverified_accounts():
    return Q(is_active=False) & (
        Q(email_verification__isnull=True) | Q(email_verification__verified_at__isnull=True)
    )


def low_rating_filter():
    condition = Q()
    for _, field in RATINGS:
        condition |= Q(**{f"{field}__lte": LOW_RATING})
    return condition


def stuck_quizzes():
    """Pares participante-curso con los intentos agotados y sin certificado."""
    certified = set(Certificate.objects.values_list("user_id", "unit_id"))
    limit = max(settings.COURSE_QUIZ_MAX_FAILED_ATTEMPTS, 1)
    failed = (
        ModuleQuizAttempt.objects.filter(passed=False, user__is_staff=False)
        .order_by()
        .values("user_id", "unit_id")
        .annotate(total=Count("id"))
        .filter(total__gte=limit)
    )
    return [
        (row["user_id"], row["unit_id"])
        for row in failed
        if (row["user_id"], row["unit_id"]) not in certified
    ]


def build_journey():
    """Cuántos participantes llegaron a cada etapa del recorrido."""
    participants = get_user_model().objects.filter(is_staff=False)
    ids = {
        "Cuentas creadas": participants.count(),
        "Evaluación completada": DiagnosticResult.objects.filter(attempt__user__is_staff=False)
        .values("attempt__user_id")
        .distinct()
        .count(),
        "Curso empezado": CourseProgress.objects.filter(completed=True, user__is_staff=False)
        .values("user_id")
        .distinct()
        .count(),
        "Certificado obtenido": Certificate.objects.filter(user__is_staff=False)
        .values("user_id")
        .distinct()
        .count(),
    }
    return [{"name": name, "total": total} for name, total in ids.items()]


def ribbon_shape(totals, width=1000, height=160):
    """Cinta cuyo grosor es proporcional a los participantes de cada etapa."""
    largest = max(totals, default=0)
    if not largest:
        return None
    middle = height / 2
    step = width / len(totals)
    curve = step / 3
    halves = [total / largest * (middle - 4) for total in totals]

    def edge(factor, reverse_order=False):
        """Recorre el borde a una fracción de la altura (-1 arriba, 1 abajo)."""
        levels = [round(middle + half * factor, 1) for half in halves]
        parts = []
        indexes = range(len(levels))
        if not reverse_order:
            parts.append(f"0 {levels[0]}")
            for index in indexes:
                end = (index + 1) * step
                if index == len(levels) - 1:
                    parts.append(f"L{end:.0f} {levels[index]}")
                    continue
                parts.append(
                    f"L{end - curve:.0f} {levels[index]}"
                    f"C{end - curve / 3:.0f} {levels[index]} {end - curve * 2 / 3:.0f} "
                    f"{levels[index + 1]} {end:.0f} {levels[index + 1]}"
                )
        else:
            parts.append(f"{width} {levels[-1]}")
            for index in reversed(list(indexes)[1:]):
                start = index * step
                parts.append(
                    f"L{start:.0f} {levels[index]}"
                    f"C{start - curve * 2 / 3:.0f} {levels[index]} {start - curve / 3:.0f} "
                    f"{levels[index - 1]} {start - curve:.0f} {levels[index - 1]}"
                )
            parts.append(f"L0 {levels[0]}")
        return "".join(parts)

    return {
        "width": width,
        "height": height,
        "body": f"M{edge(-1)}L{edge(1, reverse_order=True)}Z",
        "currents": [f"M{edge(factor)}" for factor in (-0.8, -0.45, -0.1, 0.25, 0.6, 0.85)],
    }


def build_courses():
    started = dict(
        CourseProgress.objects.filter(completed=True, user__is_staff=False)
        .order_by()
        .values_list("lesson__unit_id")
        .annotate(total=Count("user_id", distinct=True))
    )
    certified = dict(
        Certificate.objects.filter(user__is_staff=False)
        .order_by()
        .values_list("unit_id")
        .annotate(total=Count("id"))
    )
    courses = []
    for unit in CourseUnit.objects.filter(active=True):
        certificates = certified.get(unit.id, 0)
        # Quien ya tiene certificado cuenta como iniciado aunque su avance se reinicie.
        total = max(started.get(unit.id, 0), certificates)
        courses.append(
            {
                "title": unit.title,
                "certificates": certificates,
                "started": total,
                "percent": round(certificates / total * 100) if total else 0,
            }
        )
    return courses


def build_ratings():
    averages = ParticipantFeedback.objects.aggregate(
        **{field: Avg(field) for _, field in RATINGS}
    )
    return [
        {
            "name": name,
            "average": averages[field],
            "percent": round(averages[field] / 5 * 100),
        }
        for name, field in RATINGS
        if averages[field] is not None
    ]


def build_pending():
    participants = get_user_model().objects.filter(is_staff=False)
    items = (
        (
            participants.filter(unverified_accounts()).count(),
            ("Cuenta sin verificar", "Cuentas sin verificar"),
            reverse("admin:users_participant_changelist") + "?estado=sin-verificar",
        ),
        (
            len(stuck_quizzes()),
            ("Cuestionario sin aprobar", "Cuestionarios sin aprobar"),
            reverse("admin:courses_modulequizattempt_changelist") + "?situacion=sin-aprobar",
        ),
        (
            ParticipantFeedback.objects.filter(low_rating_filter()).count(),
            ("Opinión con nota baja", "Opiniones con nota baja"),
            reverse("admin:product_validation_participantfeedback_changelist") + "?nota=baja",
        ),
    )
    return [
        {"total": total, "name": names[total != 1], "url": url}
        for total, names, url in items
        if total
    ]


def build_dashboard():
    journey = build_journey()
    return {
        "journey": journey,
        "ribbon": ribbon_shape([stage["total"] for stage in journey]),
        "courses": build_courses(),
        "pending": build_pending(),
        "ratings": build_ratings(),
    }
