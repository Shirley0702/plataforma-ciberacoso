from django.urls import path

from .views import LatestDiagnosticResultView, QuestionListView, SubmitDiagnosticView


urlpatterns = [
    path("questions/", QuestionListView.as_view(), name="question-list"),
    path("submit/", SubmitDiagnosticView.as_view(), name="diagnostic-submit"),
    path("result/", LatestDiagnosticResultView.as_view(), name="diagnostic-result"),
]
