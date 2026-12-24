"""Reglas para completar actividades interactivas de una ruta asignada."""

from django.db import transaction
from django.db.models import Q
from django.utils import timezone
from rest_framework.exceptions import APIException, ValidationError

from ..models import Certificate, CourseProgress, Lesson


class CertifiedCourseConflict(APIException):
    status_code = 409
    default_detail = "La ruta certificada ya no puede marcarse como pendiente."
    default_code = "certified_course_conflict"


class PreviousLessonPending(APIException):
    status_code = 409
    default_detail = "Completa primero la actividad anterior de este curso."
    default_code = "previous_lesson_pending"


def _require_previous_lessons_completed(user, lesson):
    """Aplica en el servidor el recorrido secuencial que muestra la interfaz."""
    previous_lessons = Lesson.objects.filter(unit=lesson.unit).filter(
        Q(order__lt=lesson.order) | Q(order=lesson.order, id__lt=lesson.id)
    )
    pending = previous_lessons.exclude(
        progress__user=user,
        progress__completed=True,
    )
    if pending.exists():
        raise PreviousLessonPending()


def _configured_ids(lesson, key):
    return {
        str(item.get("id"))
        for item in lesson.interaction_config.get(key, [])
        if item.get("id") is not None
    }


def _validate_video(response):
    response_data = response if isinstance(response, dict) else {}
    if response_data.get("watched") is not True:
        raise ValidationError(
            {"interaction_response": ["Confirma que terminaste de ver el video."]}
        )
    return {"watched": True}, "Video completado. Continúa con el siguiente reto."


def _validate_visual_case_lab(lesson, response):
    cards = lesson.interaction_config.get("cards", [])
    if not cards:
        return {}, lesson.interaction_config.get("completion_message", "")

    expected = {}
    for card in cards:
        card_id = str(card.get("id", ""))
        recommended = [
            str(option["id"])
            for option in card.get("options", [])
            if option.get("id") is not None and option.get("recommended") is True
        ]
        if not card_id or len(recommended) != 1:
            raise ValidationError(
                {"interaction_response": ["El laboratorio no tiene una solución válida."]}
            )
        expected[card_id] = recommended[0]

    response_data = response if isinstance(response, dict) else {}
    submitted = response_data.get("classifications")
    normalized = (
        {str(key): str(value) for key, value in submitted.items()}
        if isinstance(submitted, dict)
        else {}
    )
    if normalized != expected:
        raise ValidationError(
            {
                "interaction_response": [
                    "Revisa las decisiones marcadas y aplica el principio de cada situación."
                ]
            }
        )
    return (
        {"classifications": expected},
        lesson.interaction_config.get("completion_message", "Laboratorio resuelto."),
    )


def _validate_exploration(lesson, response):
    response_data = response if isinstance(response, dict) else {}
    selected_items = response_data.get("selected_items")
    if not isinstance(selected_items, list):
        raise ValidationError(
            {"interaction_response": ["Explora todos los caminos antes de continuar."]}
        )
    configured_ids = _configured_ids(lesson, "options")
    selected_ids = {str(item_id) for item_id in selected_items}
    if not configured_ids or selected_ids != configured_ids:
        raise ValidationError(
            {"interaction_response": ["Explora todos los caminos antes de continuar."]}
        )
    ordered_ids = [
        str(item["id"])
        for item in lesson.interaction_config["options"]
        if str(item["id"]) in selected_ids
    ]
    recommended_ids = {
        str(item["id"])
        for item in lesson.interaction_config["options"]
        if item.get("recommended") is True
    }
    chosen_option = str(response_data.get("chosen_option", ""))
    if recommended_ids and chosen_option not in recommended_ids:
        raise ValidationError(
            {
                "interaction_response": [
                    "Después de explorar las rutas, elige la que conserva más seguridad y opciones."
                ]
            }
        )
    stored_response = {"selected_items": ordered_ids}
    expected_recoveries = {}
    for option in lesson.interaction_config["options"]:
        follow_up_options = option.get("follow_up_options", [])
        if not follow_up_options:
            continue
        recommended_recoveries = [
            str(recovery["id"])
            for recovery in follow_up_options
            if recovery.get("id") is not None and recovery.get("recommended") is True
        ]
        if len(recommended_recoveries) != 1:
            raise ValidationError(
                {"interaction_response": ["La simulación no tiene una solución válida."]}
            )
        expected_recoveries[str(option["id"])] = recommended_recoveries[0]
    if expected_recoveries:
        if len(expected_recoveries) != len(configured_ids):
            raise ValidationError(
                {"interaction_response": ["La simulación no tiene una solución válida."]}
            )
        submitted_recoveries = response_data.get("classifications")
        normalized_recoveries = (
            {str(key): str(value) for key, value in submitted_recoveries.items()}
            if isinstance(submitted_recoveries, dict)
            else {}
        )
        if normalized_recoveries != expected_recoveries:
            raise ValidationError(
                {
                    "interaction_response": [
                        "Revisa cómo recuperar o conservar el control en cada camino."
                    ]
                }
            )
        stored_response["classifications"] = expected_recoveries
    if recommended_ids:
        stored_response["chosen_option"] = chosen_option
    # El chat solo pide elegir una respuesta: no hay caminos que comparar ni recuperar.
    feedback = (
        "Comparaste las consecuencias de cada camino, recuperaste opciones y elegiste por dónde empezar."
        if expected_recoveries
        else "Elegiste la respuesta que protege sin empeorar la situación."
    )
    return stored_response, feedback


def _validate_matching(lesson, response):
    response_data = response if isinstance(response, dict) else {}
    matches = response_data.get("matches")
    configured_ids = _configured_ids(lesson, "items")
    if not isinstance(matches, dict) or not configured_ids:
        raise ValidationError(
            {"interaction_response": ["Conecta cada idea con su significado."]}
        )
    normalized_matches = {str(key): str(value) for key, value in matches.items()}
    expected_matches = {item_id: item_id for item_id in configured_ids}
    if normalized_matches != expected_matches:
        raise ValidationError(
            {"interaction_response": ["Algunas conexiones no coinciden. Inténtalo otra vez."]}
        )
    ordered_matches = {
        str(item["id"]): str(item["id"])
        for item in lesson.interaction_config["items"]
    }
    return (
        {"matches": ordered_matches},
        lesson.interaction_config.get("completion_feedback", ""),
    )


def _validate_safety_plan(lesson, response):
    response_data = response if isinstance(response, dict) else {}
    selected_items = response_data.get("selected_items")
    if not isinstance(selected_items, list):
        raise ValidationError(
            {"interaction_response": ["Ordena todos los pasos antes de continuar."]}
        )
    expected_order = [
        str(item["id"])
        for item in lesson.interaction_config.get("items", [])
        if item.get("id") is not None
    ]
    submitted_order = [str(item_id) for item_id in selected_items]
    if not expected_order or submitted_order != expected_order:
        raise ValidationError(
            {"interaction_response": ["La secuencia aún no está en el orden seguro."]}
        )
    return (
        {"selected_items": expected_order},
        lesson.interaction_config.get("completion_feedback", ""),
    )


def _validate_classification(lesson, response):
    response_data = response if isinstance(response, dict) else {}
    classifications = response_data.get("classifications")
    expected = {
        str(item["id"]): str(item["category"])
        for item in lesson.interaction_config.get("items", [])
        if item.get("id") is not None and item.get("category") is not None
    }
    normalized = (
        {str(key): str(value) for key, value in classifications.items()}
        if isinstance(classifications, dict)
        else {}
    )
    if not expected or normalized != expected:
        raise ValidationError(
            {"interaction_response": ["Revisa en qué grupo corresponde cada tarjeta."]}
        )
    return (
        {"classifications": expected},
        lesson.interaction_config.get("completion_feedback", "Clasificación completada."),
    )


def _validate_toolkit(lesson, response):
    response_data = response if isinstance(response, dict) else {}
    selected_items = response_data.get("selected_items")
    expected = [
        str(item["id"])
        for item in lesson.interaction_config.get("items", [])
        if item.get("id") is not None and item.get("recommended") is True
    ]
    submitted = [str(item_id) for item_id in selected_items] if isinstance(selected_items, list) else []
    if not expected or set(submitted) != set(expected) or len(submitted) != len(expected):
        raise ValidationError(
            {"interaction_response": ["El kit aún contiene una herramienta innecesaria o le falta una importante."]}
        )
    return (
        {"selected_items": expected},
        lesson.interaction_config.get("completion_feedback", "Kit construido correctamente."),
    )


def _validate_completion(lesson, response):
    response_data = response if isinstance(response, dict) else {}
    application_slots = lesson.interaction_config.get("application_slots", [])
    if application_slots:
        selected_items = response_data.get("selected_items")
        submitted = (
            [str(item_id) for item_id in selected_items]
            if isinstance(selected_items, list)
            else []
        )
        expected = []
        for slot in application_slots:
            recommended = [
                str(option["id"])
                for option in slot.get("options", [])
                if option.get("id") is not None and option.get("recommended") is True
            ]
            if len(recommended) != 1:
                raise ValidationError(
                    {"interaction_response": ["La actividad no tiene una solución válida."]}
                )
            expected.append(recommended[0])
        if submitted != expected:
            raise ValidationError(
                {"interaction_response": ["Revisa las partes marcadas y construye una respuesta aplicable."]}
            )
        return (
            {"selected_items": expected},
            lesson.interaction_config.get(
                "completion_feedback",
                "Construiste una respuesta segura para el caso.",
            ),
        )

    chosen_option = str(response_data.get("chosen_option", ""))
    recommended = {
        str(option["id"])
        for option in lesson.interaction_config.get("options", [])
        if option.get("id") is not None and option.get("recommended") is True
    }
    if not recommended or chosen_option not in recommended:
        raise ValidationError(
            {"interaction_response": ["Esa pieza todavía no completa la respuesta."]}
        )
    return (
        {"chosen_option": chosen_option},
        "Completaste la respuesta con la idea que conserva más seguridad y control.",
    )


def _validated_interaction(lesson, response):
    if lesson.interaction_type == Lesson.InteractionType.GUIDED:
        return _validate_visual_case_lab(lesson, response)
    if lesson.interaction_type == Lesson.InteractionType.VIDEO:
        return _validate_video(response)
    if lesson.interaction_type in {
        Lesson.InteractionType.DECISION,
        Lesson.InteractionType.PRACTICE,
    }:
        return _validate_exploration(lesson, response)
    if lesson.interaction_type == Lesson.InteractionType.MATCHING:
        return _validate_matching(lesson, response)
    if lesson.interaction_type == Lesson.InteractionType.CLASSIFICATION:
        return _validate_classification(lesson, response)
    if lesson.interaction_type == Lesson.InteractionType.TOOLKIT:
        return _validate_toolkit(lesson, response)
    if lesson.interaction_type == Lesson.InteractionType.COMPLETION:
        return _validate_completion(lesson, response)
    if lesson.interaction_type == Lesson.InteractionType.SAFETY_PLAN:
        return _validate_safety_plan(lesson, response)
    raise ValidationError(
        {"interaction_response": ["El tipo de actividad no es válido."]}
    )


@transaction.atomic
def update_lesson_progress(user, lesson, completed, interaction_response=None):
    if Certificate.objects.filter(user=user, unit=lesson.unit).exists() and not completed:
        raise CertifiedCourseConflict()
    if completed:
        _require_previous_lessons_completed(user, lesson)

    stored_response, feedback = (
        _validated_interaction(lesson, interaction_response) if completed else ({}, "")
    )
    progress, _ = CourseProgress.objects.get_or_create(user=user, lesson=lesson)
    progress.completed = completed
    progress.completed_at = timezone.now() if completed else None
    progress.interaction_response = stored_response
    progress.save(update_fields=("completed", "completed_at", "interaction_response"))

    completed_count = CourseProgress.objects.filter(
        user=user, completed=True, lesson__unit=lesson.unit
    ).count()
    total_count = Lesson.objects.filter(unit=lesson.unit).count()
    return {
        "lesson_id": lesson.id,
        "completed": completed,
        "progress": round(completed_count / total_count * 100) if total_count else 0,
        "feedback": feedback,
        "quiz_unlocked": bool(total_count) and completed_count == total_count,
    }
