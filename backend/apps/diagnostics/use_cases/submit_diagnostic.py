from collections import Counter, defaultdict

from django.db import transaction
from django.utils import timezone
from rest_framework.exceptions import APIException

from apps.courses.models import CourseUnit

from ..models import DiagnosticAnswer, DiagnosticAttempt, DiagnosticResult
from .preparation import MAXIMUM_WEIGHT, build_preparation

PREVENTIVE_ROUTE_SLUG = "fundamentos-preventivos"
SCORING_VERSION = "multidimensional-profile-v4"
VALIDATION_STATUS = "pending_field_validation"
MAXIMUM_ROUTE_UNITS = 2


class CourseCatalogUnavailable(APIException):
    status_code = 409
    default_detail = "No existen módulos activos para construir la ruta."
    default_code = "course_catalog_unavailable"


def _dimension_units(options):
    unit_ids = {
        option.question.primary_unit_id
        for option in options
        if option.question.primary_unit_id
    }
    return list(
        CourseUnit.objects.filter(id__in=unit_ids, active=True).order_by("order", "id")
    )


def _calculate_scores(options, units):
    scores = defaultdict(int, {unit.id: 0 for unit in units})
    for option in options:
        unit_id = option.question.primary_unit_id
        if unit_id in scores:
            scores[unit_id] += option.weight
    return dict(scores)


def _severity_by_unit(options):
    """Valores de las respuestas de cada curso, de la más grave a la más leve."""
    weights = defaultdict(list)
    for option in options:
        weights[option.question.primary_unit_id].append(option.weight)
    return {unit_id: sorted(values, reverse=True) for unit_id, values in weights.items()}


def _maximum_scores(options):
    """Puntaje más alto posible de cada curso: no todos tienen el mismo número de preguntas."""
    questions = Counter(option.question.primary_unit_id for option in options)
    return {unit_id: total * MAXIMUM_WEIGHT for unit_id, total in questions.items()}


def _prioritized_units(options, units, scores, maximums):
    """Elige los cursos con mayor puntaje relativo, hasta el máximo de la ruta.

    Si dos cursos empatan, va primero el que tiene la respuesta más grave: una
    amenaza (3) pesa más que varios hechos aislados (1) que suman lo mismo. Solo
    si las respuestas son idénticas en gravedad decide el orden del catálogo.
    """
    severity = _severity_by_unit(options)
    ranked = sorted(
        (unit for unit in units if scores[unit.id] > 0),
        key=lambda unit: (
            -scores[unit.id] / maximums[unit.id],
            [-weight for weight in severity[unit.id]],
            unit.order,
            unit.id,
        ),
    )
    return ranked[:MAXIMUM_ROUTE_UNITS]


def _preventive_unit():
    unit = CourseUnit.objects.filter(slug=PREVENTIVE_ROUTE_SLUG, active=True).first()
    if unit is None:
        raise CourseCatalogUnavailable()
    return unit


def _build_profile(units, scores, maximums, recommended_units, route_type):
    shares = {unit.id: scores[unit.id] / maximums[unit.id] for unit in units}
    score_bands = sorted(
        {shares[unit.id] for unit in recommended_units if unit.id in scores},
        reverse=True,
    )
    priorities = {
        unit.id: score_bands.index(shares[unit.id]) + 1
        for unit in recommended_units
        if unit.id in scores
    }
    if route_type == "preventive_general":
        priorities = {recommended_units[0].id: 1}
    return {
        "instrument_version": SCORING_VERSION,
        "validation_status": VALIDATION_STATUS,
        "route_type": route_type,
        "recommended_unit_ids": [unit.id for unit in recommended_units],
        "dimensions": [
            {
                "unit_id": unit.id,
                "score": scores[unit.id],
                "maximum": maximums[unit.id],
                "percentage": round(shares[unit.id] * 100),
                "priority": priorities.get(unit.id),
            }
            for unit in units
        ],
    }


@transaction.atomic
def create_diagnostic_result(user, options):
    attempt = DiagnosticAttempt.objects.create(user=user)
    DiagnosticAnswer.objects.bulk_create(
        [
            DiagnosticAnswer(
                attempt=attempt,
                question=option.question,
                option=option,
            )
            for option in options
        ]
    )

    units = _dimension_units(options)
    if not units:
        raise CourseCatalogUnavailable()
    scores = _calculate_scores(options, units)
    maximums = _maximum_scores(options)
    recommended_units = _prioritized_units(options, units, scores, maximums)
    route_type = "prioritized"
    if not recommended_units:
        recommended_units = [_preventive_unit()]
        route_type = "preventive_general"

    attempt.completed_at = timezone.now()
    attempt.save(update_fields=("completed_at",))
    profile = _build_profile(units, scores, maximums, recommended_units, route_type)
    profile["preparation"] = build_preparation(options)
    return DiagnosticResult.objects.create(
        attempt=attempt,
        suggested_unit=recommended_units[0],
        maximum_score=max(scores.values(), default=0),
        scoring_version=SCORING_VERSION,
        scores={str(unit_id): score for unit_id, score in scores.items()},
        profile=profile,
    )
