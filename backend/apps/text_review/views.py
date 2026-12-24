from rest_framework import status
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from apps.diagnostics.models import DiagnosticResult
from apps.users.permissions import IsLearningParticipant

from .models import TextReview
from .serializers import TextReviewRequestSerializer
from .use_cases import present_review, review_text


def _belongs_to_current_route(review):
    """Repetir la evaluación cambia los cursos: el recomendado antes puede ya no estar."""
    current = (
        DiagnosticResult.objects.filter(attempt__user=review.user)
        .order_by("-created_at")
        .values_list("id", flat=True)
        .first()
    )
    return review.diagnostic_result_id == current


class TextReviewView(APIView):
    permission_classes = [IsLearningParticipant]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "text_review"

    def post(self, request):
        serializer = TextReviewRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        result = review_text(request.user, serializer.validated_data["text"])
        return Response(result, status=status.HTTP_201_CREATED)


class LatestTextReviewView(APIView):
    permission_classes = [IsLearningParticipant]

    def get(self, request):
        latest = (
            TextReview.objects.filter(user=request.user)
            .select_related("recommended_unit")
            .first()
        )
        if latest and not _belongs_to_current_route(latest):
            latest.recommended_unit = None
        return Response(present_review(latest) if latest else None)

