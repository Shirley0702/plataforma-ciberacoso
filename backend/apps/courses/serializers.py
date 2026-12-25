from rest_framework import serializers

from .models import (
    Certificate,
    CourseUnit,
    Lesson,
    ModuleQuizAttempt,
    ModuleQuizOption,
    ModuleQuizQuestion,
)


class LessonSerializer(serializers.ModelSerializer):
    completed = serializers.SerializerMethodField()
    interaction_response = serializers.SerializerMethodField()

    class Meta:
        model = Lesson
        fields = (
            "id",
            "title",
            "summary",
            "content",
            "interaction_type",
            "duration_minutes",
            "interaction_prompt",
            "interaction_config",
            "order",
            "completed",
            "interaction_response",
        )

    def get_completed(self, obj):
        return obj.id in self.context.get("completed_ids", set())

    def get_interaction_response(self, obj):
        return self.context.get("interaction_responses", {}).get(obj.id, {})


class ModuleQuizOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ModuleQuizOption
        fields = ("id", "label", "order")


class ModuleQuizQuestionSerializer(serializers.ModelSerializer):
    options = ModuleQuizOptionSerializer(many=True, read_only=True)

    class Meta:
        model = ModuleQuizQuestion
        fields = ("id", "text", "order", "options")


class ModuleQuizAttemptSerializer(serializers.ModelSerializer):
    class Meta:
        model = ModuleQuizAttempt
        fields = ("id", "score_percentage", "passed", "module_scores", "created_at")


class CertificateSerializer(serializers.ModelSerializer):
    course_title = serializers.CharField(source="unit.title", read_only=True)
    download_url = serializers.SerializerMethodField()
    verification_url = serializers.SerializerMethodField()

    class Meta:
        model = Certificate
        fields = (
            "verification_code",
            "course_title",
            "issued_at",
            "download_url",
            "verification_url",
        )

    def get_download_url(self, obj):
        return f"/courses/certificates/{obj.verification_code}/download/"

    def get_verification_url(self, obj):
        return f"/courses/certificates/verify/{obj.verification_code}/"


class EarnedCertificateSerializer(CertificateSerializer):
    poster_url = serializers.SerializerMethodField()

    class Meta(CertificateSerializer.Meta):
        fields = (*CertificateSerializer.Meta.fields, "poster_url")

    def get_poster_url(self, obj):
        """Portada del primer video del curso; vacía si no tiene."""
        for lesson in obj.unit.lessons.all():
            poster_url = (lesson.interaction_config or {}).get("poster_url")
            if poster_url:
                return poster_url
        return ""


class CourseUnitSerializer(serializers.ModelSerializer):
    priority = serializers.SerializerMethodField()
    lessons = serializers.SerializerMethodField()
    quiz_unlocked = serializers.SerializerMethodField()
    quiz_questions = serializers.SerializerMethodField()
    latest_quiz = serializers.SerializerMethodField()
    certificate = serializers.SerializerMethodField()

    class Meta:
        model = CourseUnit
        fields = (
            "id",
            "title",
            "slug",
            "description",
            "order",
            "priority",
            "duration_minutes",
            "lessons",
            "quiz_unlocked",
            "quiz_questions",
            "latest_quiz",
            "certificate",
        )

    def get_lessons(self, obj):
        return LessonSerializer(obj.lessons.all(), many=True, context=self.context).data

    def get_priority(self, obj):
        return self.context.get("priority_levels", {}).get(obj.id, 1)

    def get_quiz_unlocked(self, obj):
        lesson_ids = {lesson.id for lesson in obj.lessons.all()}
        completed_ids = self.context.get("completed_ids", set())
        return bool(lesson_ids) and lesson_ids.issubset(completed_ids)

    def get_quiz_questions(self, obj):
        if not self.get_quiz_unlocked(obj):
            return []
        questions = [question for question in obj.quiz_questions.all() if question.active]
        return ModuleQuizQuestionSerializer(questions, many=True).data

    def get_latest_quiz(self, obj):
        attempt = self.context.get("latest_quizzes", {}).get(obj.id)
        if not attempt:
            return None
        attempts_left, retry_at = self.context.get("quiz_availability", {}).get(
            obj.id, (None, None)
        )
        return {
            **ModuleQuizAttemptSerializer(attempt).data,
            "attempts_left": attempts_left,
            "retry_at": retry_at,
        }

    def get_certificate(self, obj):
        certificate = self.context.get("certificates", {}).get(obj.id)
        return CertificateSerializer(certificate).data if certificate else None
