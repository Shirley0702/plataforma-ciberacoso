"""Resumen del recorrido de cada participante para el panel de administración."""

from collections import defaultdict

from apps.courses.models import Certificate, CourseProgress, CourseUnit, Lesson
from apps.diagnostics.models import DiagnosticResult

from .models import EmailVerification, UserProfile


def account_status(user, verification):
    if user.is_active:
        return "verified"
    if verification is not None and verification.verified_at is not None:
        return "disabled"
    return "unverified"


def summarize_participants(users):
    """Reúne cuenta, evaluación, cursos y certificados con pocas consultas."""
    users = list(users)
    ids = [user.pk for user in users]
    profiles = UserProfile.objects.in_bulk(ids, field_name="user_id")
    verifications = EmailVerification.objects.in_bulk(ids, field_name="user_id")
    results = {}
    for result in DiagnosticResult.objects.filter(attempt__user_id__in=ids).order_by(
        "created_at"
    ).select_related("attempt"):
        results[result.attempt.user_id] = result

    units = CourseUnit.objects.in_bulk()
    lesson_ids = defaultdict(set)
    for lesson_id, unit_id in Lesson.objects.values_list("id", "unit_id"):
        lesson_ids[unit_id].add(lesson_id)
    completed = defaultdict(set)
    for user_id, lesson_id in CourseProgress.objects.filter(
        user_id__in=ids, completed=True
    ).values_list("user_id", "lesson_id"):
        completed[user_id].add(lesson_id)
    certificates = defaultdict(dict)
    for certificate in Certificate.objects.filter(user_id__in=ids):
        certificates[certificate.user_id][certificate.unit_id] = certificate.issued_at

    summaries = {}
    for user in users:
        profile = profiles.get(user.pk)
        verification = verifications.get(user.pk)
        result = results.get(user.pk)
        assigned = []
        if result is not None:
            assigned = result.profile.get("recommended_unit_ids") or [result.suggested_unit_id]
        courses = []
        for unit_id in assigned:
            if unit_id not in units or not units[unit_id].active:
                continue
            total = len(lesson_ids[unit_id])
            done = len(lesson_ids[unit_id] & completed[user.pk])
            courses.append(
                {
                    "title": units[unit_id].title,
                    "done": done,
                    "total": total,
                    "percent": round(done / total * 100) if total else 0,
                    "certified_at": certificates[user.pk].get(unit_id),
                }
            )
        done = sum(course["done"] for course in courses)
        total = sum(course["total"] for course in courses)
        name = (profile.full_name if profile else "") or user.username
        summaries[user.pk] = {
            "name": name,
            "initials": "".join(part[0] for part in name.split()[:2]).upper(),
            "university": profile.university if profile else "",
            "status": account_status(user, verification),
            "verified_at": verification.verified_at if verification else None,
            "evaluated_at": result.created_at if result else None,
            "courses": courses,
            "done": done,
            "total": total,
            "percent": round(done / total * 100) if total else 0,
            "certificates": len(certificates[user.pk]),
        }
    return summaries
