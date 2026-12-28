from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.users.permissions import IsLearningParticipant

from .models import DiagnosticQuestion, DiagnosticResult
from .serializers import (
    DiagnosticQuestionSerializer,
    DiagnosticResultSerializer,
    DiagnosticSubmissionSerializer,
)
from .use_cases import create_diagnostic_result


class QuestionListView(APIView):
    permission_classes = [IsLearningParticipant]

    def get(self, request):
        questions = (
            DiagnosticQuestion.objects.filter(active=True)
            .prefetch_related("options")
        )
        serializer = DiagnosticQuestionSerializer(questions, many=True)
        return Response(serializer.data)


class SubmitDiagnosticView(APIView):
    permission_classes = [IsLearningParticipant]

    def post(self, request):
        submission = DiagnosticSubmissionSerializer(data=request.data)
        submission.is_valid(raise_exception=True)
        result = create_diagnostic_result(
            request.user,
            submission.validated_data["answers"],
        )
        return Response(
            DiagnosticResultSerializer(result).data,
            status=status.HTTP_201_CREATED,
        )


class LatestDiagnosticResultView(APIView):
    """Último resultado de la persona, o vacío si todavía no hace la evaluación."""

    permission_classes = [IsLearningParticipant]

    def get(self, request):
        result = (
            DiagnosticResult.objects.filter(attempt__user=request.user)
            .select_related("suggested_unit")
            .order_by("-created_at")
            .first()
        )
        return Response(DiagnosticResultSerializer(result).data if result else None)
