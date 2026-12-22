"""Validación, calificación y certificación del cuestionario final."""

import math
import secrets
from datetime import timedelta

from django.conf import settings
from django.db import transaction
from django.utils import timezone
from rest_framework.exceptions import APIException, PermissionDenied, ValidationError

from ..models import (
    Certificate,
    CourseProgress,
    Lesson,
    ModuleQuizAttempt,
    ModuleQuizQuestion,
)


PASSING_SCORE_PERCENT = 80


class QuizRetryLimited(APIException):
    status_code = 429
    default_detail = "Alcanzaste el número de intentos permitidos. Repasa el contenido e inténtalo más tarde."
    default_code = "quiz_retry_limited"


def quiz_availability(user, unit_id):
    """Intentos que quedan y, si se agotaron, cuándo se puede volver a intentar."""
    max_failed = settings.COURSE_QUIZ_MAX_FAILED_ATTEMPTS
    if max_failed <= 0:
        return None, None
    window = timedelta(minutes=settings.COURSE_QUIZ_RETRY_MINUTES)
    now = timezone.now()
    recent_failures = list(
        ModuleQuizAttempt.objects.filter(
            user=user,
            unit_id=unit_id,
            passed=False,
            created_at__gt=now - window,
        )
        .order_by("-created_at")
        .values_list("created_at", flat=True)[:max_failed]
    )
    if len(recent_failures) < max_failed:
        return max_failed - len(recent_failures), None
    return 0, recent_failures[-1] + window


def _require_retry_available(user, unit):
    """Evita aprobar por ensayo y error limitando los intentos fallidos recientes."""
    _, retry_at = quiz_availability(user, unit.id)
    if retry_at is None:
        return
    max_failed = settings.COURSE_QUIZ_MAX_FAILED_ATTEMPTS
    minutes = max(1, math.ceil((retry_at - timezone.now()).total_seconds() / 60))
    raise QuizRetryLimited(
        f"Alcanzaste {max_failed} intentos sin aprobar. Repasa las actividades "
        f"y vuelve a intentarlo en {minutes} minuto{'s' if minutes != 1 else ''}."
    )


def _validate_answer_map(raw_answers, questions):
    if not isinstance(raw_answers, list):
        raise ValidationError({"answers": ["Envía una lista de respuestas."]})

    answer_map = {}
    for answer in raw_answers:
        try:
            question_id = int(answer["question_id"])
            option_id = int(answer["option_id"])
        except (KeyError, TypeError, ValueError):
            raise ValidationError(
                {"answers": ["Cada respuesta debe incluir pregunta y opción."]}
            )
        if question_id in answer_map:
            raise ValidationError(
                {"answers": ["No se puede responder dos veces una pregunta."]}
            )
        answer_map[question_id] = option_id

    if set(answer_map) != {question.id for question in questions}:
        raise ValidationError(
            {"answers": ["Debes responder todas las preguntas del curso."]}
        )
    return answer_map


def _calculate_score(questions, answer_map):
    """Devuelve la nota y los aciertos por módulo, sin revelar qué pregunta falló."""
    correct_count = 0
    modules = {}
    for question in questions:
        options_by_id = {option.id: option for option in question.options.all()}
        option = options_by_id.get(answer_map[question.id])
        if option is None:
            raise ValidationError(
                {"answers": ["Una opción seleccionada no pertenece a su pregunta."]}
            )
        correct_count += int(option.is_correct)
        if question.module_number:
            module = modules.setdefault(
                question.module_number,
                {"module": question.module_number, "correct": 0, "total": 0},
            )
            module["correct"] += int(option.is_correct)
            module["total"] += 1
    score = round(correct_count / len(questions) * 100) if questions else 0
    return score, [modules[number] for number in sorted(modules)]


def _new_certificate_code():
    while True:
        code = secrets.token_hex(8).upper()
        if not Certificate.objects.filter(verification_code=code).exists():
            return code


@transaction.atomic
def submit_module_quiz(user, unit, raw_answers):
    lesson_count = Lesson.objects.filter(unit=unit).count()
    completed_count = CourseProgress.objects.filter(
        user=user, lesson__unit=unit, completed=True
    ).count()
    if not lesson_count or completed_count != lesson_count:
        raise PermissionDenied(
            "Completa todos los microcontenidos y la actividad antes del cuestionario."
        )

    _require_retry_available(user, unit)
    questions = list(
        ModuleQuizQuestion.objects.filter(unit=unit, active=True).prefetch_related(
            "options"
        )
    )
    answer_map = _validate_answer_map(raw_answers, questions)
    score, module_scores = _calculate_score(questions, answer_map)
    passed = score >= PASSING_SCORE_PERCENT
    attempt = ModuleQuizAttempt.objects.create(
        user=user,
        unit=unit,
        score_percentage=score,
        passed=passed,
        module_scores=module_scores,
    )
    certificate = None
    if passed:
        certificate, _ = Certificate.objects.get_or_create(
            user=user,
            unit=unit,
            defaults={"verification_code": _new_certificate_code()},
        )
    return attempt, certificate
