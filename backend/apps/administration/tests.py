import csv
import copy
import os
from io import StringIO
from unittest.mock import patch

from django.contrib.admin.models import LogEntry
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from django.core.management import call_command
from django.test import TestCase
from django.urls import reverse
from django.utils import timezone

from apps.courses.models import (
    Certificate,
    CourseProgress,
    CourseUnit,
    Lesson,
    ModuleQuizAttempt,
    ModuleQuizQuestion,
)
from apps.diagnostics.models import DiagnosticAttempt, DiagnosticQuestion, DiagnosticResult
from apps.diagnostics.use_cases import build_preparation
from apps.product_validation.models import ParticipantFeedback
from apps.resources.models import OrientationResource
from apps.text_review.models import TextReview
from apps.users.models import EmailVerification, UserProfile
from initial_data import seed_catalog

from .dashboard import RATINGS, build_dashboard, ribbon_shape
from .menu import MENU
from .models import SeedRecord


User = get_user_model()
PASSWORDS = {
    "DEMO_USER_PASSWORD": "DemoSinPredecir2026!",
    "DEMO_ADMIN_PASSWORD": "AdminSinPredecir2026!",
}


def load_catalog(**environment):
    with patch.dict(os.environ, {**PASSWORDS, **environment}):
        call_command("seed_initial_data", stdout=StringIO())


class PanelEditsSurviveRestartTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        load_catalog()

    def test_edited_contents_and_their_results_are_kept(self):
        demo = User.objects.get(username="demo")
        unit = CourseUnit.objects.get(slug="acoso-vertical")
        unit.title = "Título del panel"
        unit.active = False
        unit.save()
        lesson = unit.lessons.first()
        lesson.content = "Contenido del panel"
        lesson.save()
        other = CourseUnit.objects.get(slug="acoso-horizontal")
        question = other.quiz_questions.first()
        question.text = "Pregunta del panel"
        question.save()
        ModuleQuizAttempt.objects.create(
            user=demo, unit=other, score_percentage=100, passed=True
        )
        Certificate.objects.create(user=demo, unit=other, verification_code="SE-CONSERVA")
        scenario = DiagnosticQuestion.objects.first()
        option = scenario.options.first()
        option.label = "Respuesta del panel"
        option.save()
        resource = OrientationResource.objects.get(name="ECU 911")
        resource.name = "Emergencias"
        resource.phone = "911"
        resource.save()

        load_catalog()

        for item in (unit, lesson, question, option, resource):
            item.refresh_from_db()
        self.assertEqual((unit.title, unit.active), ("Título del panel", False))
        self.assertEqual(lesson.content, "Contenido del panel")
        self.assertEqual(question.text, "Pregunta del panel")
        self.assertEqual(option.label, "Respuesta del panel")
        self.assertEqual(resource.phone, "911")
        self.assertEqual(OrientationResource.objects.count(), 3)
        self.assertTrue(Certificate.objects.filter(verification_code="SE-CONSERVA").exists())
        self.assertTrue(ModuleQuizAttempt.objects.filter(user=demo, unit=other).exists())

    def test_added_and_deleted_contents_are_respected(self):
        unit = CourseUnit.objects.get(slug="acoso-vertical")
        added_lesson = Lesson.objects.create(
            unit=unit, title="Nueva", summary="Nueva", content="Nueva", order=11
        )
        added_unit = CourseUnit.objects.create(
            title="Curso nuevo", slug="curso-nuevo", description="Nuevo", order=6
        )
        added_question = ModuleQuizQuestion.objects.create(unit=unit, text="Nueva", order=11)
        added_scenario = DiagnosticQuestion.objects.create(text="Nueva", order=99)
        unit.lessons.get(order=2).delete()
        OrientationResource.objects.get(name="ECU 911").delete()
        User.objects.get(username="demo").delete()

        load_catalog()

        self.assertTrue(Lesson.objects.filter(pk=added_lesson.pk).exists())
        self.assertFalse(unit.lessons.filter(order=2).exists())
        self.assertFalse(OrientationResource.objects.filter(name="ECU 911").exists())
        self.assertFalse(User.objects.filter(username="demo").exists())
        for item in (added_unit, added_question, added_scenario):
            item.refresh_from_db()
            self.assertTrue(item.active)

    def test_deleted_course_does_not_block_the_load(self):
        CourseUnit.objects.get(slug="acoso-vertical").delete()
        load_catalog()
        self.assertFalse(CourseUnit.objects.filter(slug="acoso-vertical").exists())

    def test_new_catalog_versions_update_only_what_was_not_edited(self):
        units = list(copy.deepcopy(seed_catalog.COURSE_UNITS))
        units[0]["title"] = "Título de la versión nueva"
        units[1]["title"] = "Otro título de la versión nueva"
        units[0]["quiz"][0]["text"] = "Pregunta de la versión nueva"
        demo = User.objects.get(username="demo")
        first, second = CourseUnit.objects.order_by("order")[:2]
        Certificate.objects.create(user=demo, unit=first, verification_code="PRIMERO")
        Certificate.objects.create(user=demo, unit=second, verification_code="SEGUNDO")
        second.title = "Título del panel"
        second.save()

        with patch.object(seed_catalog, "COURSE_UNITS", units):
            load_catalog()

        first.refresh_from_db()
        second.refresh_from_db()
        self.assertEqual(first.title, "Título de la versión nueva")
        self.assertEqual(second.title, "Título del panel")
        self.assertEqual(first.quiz_questions.first().text, "Pregunta de la versión nueva")
        # Cambiar solo la redacción de una pregunta no borra lo que ya se aprobó.
        self.assertTrue(Certificate.objects.filter(verification_code="PRIMERO").exists())
        self.assertTrue(Certificate.objects.filter(verification_code="SEGUNDO").exists())

    def test_contents_removed_from_the_catalog_are_retired(self):
        units = list(copy.deepcopy(seed_catalog.COURSE_UNITS))
        units[0]["learning_items"] = units[0]["learning_items"][:-1]
        removed = units.pop()
        with patch.object(seed_catalog, "COURSE_UNITS", units), patch.object(
            seed_catalog,
            "DIAGNOSTIC_SCENARIOS",
            [
                scenario
                for scenario in seed_catalog.DIAGNOSTIC_SCENARIOS
                if scenario["unit_slug"] != removed["slug"]
            ],
        ):
            load_catalog()
        self.assertFalse(CourseUnit.objects.get(slug=removed["slug"]).active)
        self.assertEqual(CourseUnit.objects.order_by("order").first().lessons.count(), 9)

    def test_questions_of_the_previous_instrument_are_retired_with_their_answers(self):
        demo = User.objects.get(username="demo")
        previous = DiagnosticQuestion.objects.create(text="Editada en el panel", order=1)
        option = previous.options.create(label="Respuesta original", order=1)
        attempt = DiagnosticAttempt.objects.create(user=demo)
        attempt.answers.create(question=previous, option=option)
        SeedRecord.objects.create(key="evaluacion/1", object_id=previous.pk, state={})

        load_catalog()

        previous.refresh_from_db()
        self.assertFalse(previous.active)
        self.assertEqual(attempt.answers.get().option.label, "Respuesta original")
        self.assertFalse(SeedRecord.objects.filter(key="evaluacion/1").exists())
        self.assertEqual(DiagnosticQuestion.objects.filter(active=True).count(), 18)

    def test_password_changes_only_when_the_environment_changes(self):
        admin = User.objects.get(username="admin")
        admin.set_password("Clave-Del-Panel-2026!")
        admin.save()

        load_catalog()
        admin.refresh_from_db()
        self.assertTrue(admin.check_password("Clave-Del-Panel-2026!"))

        load_catalog(DEMO_ADMIN_PASSWORD="Clave-Nueva-Env-2026!")
        admin.refresh_from_db()
        self.assertTrue(admin.check_password("Clave-Nueva-Env-2026!"))


class PanelTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.admin = User.objects.create_superuser("jefa", "jefa@example.com", "x")
        cls.unit = CourseUnit.objects.create(
            title="Curso uno", slug="curso-uno", description="Descripción", order=1
        )
        cls.lesson = Lesson.objects.create(
            unit=cls.unit, title="Actividad uno", summary="Resumen", content="Texto", order=1
        )
        cls.user = User.objects.create_user("ana", "ana@example.com", "x")
        UserProfile.objects.create(user=cls.user, full_name="Ana Pérez")
        cls.attempt = DiagnosticAttempt.objects.create(
            user=cls.user, completed_at=timezone.now()
        )
        DiagnosticResult.objects.create(attempt=cls.attempt, suggested_unit=cls.unit)
        CourseProgress.objects.create(user=cls.user, lesson=cls.lesson, completed=True)
        Certificate.objects.create(user=cls.user, unit=cls.unit, verification_code="ABC")

    def setUp(self):
        self.client.force_login(self.admin)

    def test_every_menu_section_opens_and_is_marked_as_current(self):
        for _, sections in MENU:
            for _, _, tabs, _ in sections:
                for _, label in tabs:
                    app_label, model_name = label.lower().split(".")
                    with self.subTest(section=label):
                        response = self.client.get(
                            reverse(f"admin:{app_label}_{model_name}_changelist")
                        )
                        self.assertEqual(response.status_code, 200)
                        self.assertContains(response, 'aria-current="page"')

    def test_menu_shows_only_the_sections_the_account_may_open(self):
        staff = User.objects.create_user("ayudante", password="x", is_staff=True)
        staff.user_permissions.add(
            Permission.objects.get(codename="view_orientationresource")
        )
        self.client.force_login(staff)
        response = self.client.get(reverse("admin:index"))
        self.assertContains(response, "Recursos de apoyo")
        self.assertNotContains(response, "Orientación privada")
        self.assertIsNone(response.context["dashboard"])
        response = self.client.get(reverse("admin:search"), {"q": "ana"})
        self.assertNotContains(response, "ana@example.com")

    def test_dashboard_counts_participants_and_pending_work(self):
        pending = User.objects.create_user("beto", is_active=False)
        EmailVerification.objects.create(
            user=pending, code_digest="x", expires_at=timezone.now()
        )
        for _ in range(3):
            ModuleQuizAttempt.objects.create(
                user=pending, unit=self.unit, score_percentage=20, passed=False
            )
        ParticipantFeedback.objects.create(
            user=self.user,
            app_version="1",
            ease_of_use=2,
            content_clarity=5,
            educational_usefulness=5,
            satisfaction=5,
            accessibility=5,
        )
        dashboard = build_dashboard()
        self.assertEqual([stage["total"] for stage in dashboard["journey"]], [2, 1, 1, 1])
        self.assertEqual([item["total"] for item in dashboard["pending"]], [1, 1, 1])
        for item in dashboard["pending"]:
            with self.subTest(item=item["name"]):
                response = self.client.get(item["url"])
                self.assertEqual(response.status_code, 200)
                self.assertGreaterEqual(response.context["cl"].result_count, 1)
        self.assertEqual(self.client.get(reverse("admin:index")).status_code, 200)

    def test_empty_platform_has_no_ribbon(self):
        self.assertIsNone(ribbon_shape([0, 0, 0, 0]))

    def test_results_cannot_be_altered(self):
        certificate = Certificate.objects.get()
        change = reverse("admin:courses_certificate_change", args=[certificate.pk])
        self.assertEqual(self.client.get(change).status_code, 200)
        self.assertEqual(self.client.post(change, {}).status_code, 403)
        self.assertEqual(
            self.client.get(reverse("admin:courses_certificate_add")).status_code, 403
        )
        self.assertEqual(
            self.client.post(
                reverse("admin:courses_certificate_delete", args=[certificate.pk])
            ).status_code,
            403,
        )

    def test_participant_can_be_reviewed_deactivated_and_deleted(self):
        listing = self.client.get(reverse("admin:users_participant_changelist"))
        self.assertContains(listing, "Ana Pérez")
        self.assertNotContains(listing, "jefa@example.com")
        summary = self.client.get(
            reverse("admin:users_participant_summary", args=[self.user.pk])
        )
        self.assertContains(summary, "1 de 1")

        toggle = reverse("admin:users_participant_toggle", args=[self.user.pk])
        self.assertEqual(self.client.get(toggle).status_code, 405)
        self.client.post(toggle, {"activar": "0"})
        self.user.refresh_from_db()
        self.assertFalse(self.user.is_active)
        self.assertEqual(LogEntry.objects.get().change_message, "Cuenta desactivada")

        response = self.client.post(
            reverse("resend_verification"), {"email": self.user.email}
        )
        self.assertEqual(response.status_code, 400)

        delete = reverse("admin:users_participant_delete", args=[self.user.pk])
        self.client.post(delete, {"post": "yes"})
        self.assertFalse(User.objects.filter(pk=self.user.pk).exists())

    def test_administrators_are_not_reachable_as_participants(self):
        toggle = reverse("admin:users_participant_toggle", args=[self.admin.pk])
        self.assertEqual(self.client.post(toggle, {"activar": "0"}).status_code, 404)

    def test_new_administrator_can_enter_the_panel(self):
        self.client.post(
            reverse("admin:users_administrator_add"),
            {
                "username": "colega",
                "email": "colega@example.com",
                "password1": "Clave-Larga-2026!",
                "password2": "Clave-Larga-2026!",
            },
        )
        self.assertTrue(User.objects.get(username="colega").is_staff)

    def test_new_accounts_only_ask_for_a_password(self):
        for section in ("participant", "administrator"):
            url = reverse(f"admin:users_{section}_add")
            page = self.client.get(url)
            self.assertNotContains(page, 'name="usable_password"')
            self.assertNotContains(page, "LDAP")
            self.assertEqual(self.client.post(url, {"username": "sin-clave"}).status_code, 200)
        self.assertFalse(User.objects.filter(username="sin-clave").exists())
        self.client.post(
            reverse("admin:users_participant_add"),
            {
                "username": "nueva",
                "email": "nueva@example.com",
                "password1": "Clave-Larga-2026!",
                "password2": "Clave-Larga-2026!",
            },
        )
        self.assertTrue(User.objects.get(username="nueva").check_password("Clave-Larga-2026!"))

    def test_resource_list_does_not_mark_non_emergencies_as_errors(self):
        OrientationResource.objects.create(name="Consejería", description="Apoyo", emergency=False)
        page = self.client.get(reverse("admin:resources_orientationresource_changelist"))
        self.assertContains(page, '<td class="field-for_emergencies">—</td>', html=True)
        self.assertNotContains(page, "icon-no")

    def _course_form(self, **changes):
        prefix = "lessons-0"
        return {
            "title": self.unit.title,
            "description": self.unit.description,
            "duration_minutes": 10,
            "order": 1,
            "active": "on",
            "lessons-TOTAL_FORMS": 1,
            "lessons-INITIAL_FORMS": 1,
            f"{prefix}-id": self.lesson.pk,
            f"{prefix}-unit": self.unit.pk,
            f"{prefix}-title": "Título corregido",
            f"{prefix}-summary": "Resumen",
            f"{prefix}-content": "Texto",
            f"{prefix}-interaction_type": "guided",
            f"{prefix}-duration_minutes": 5,
            f"{prefix}-order": 1,
            f"{prefix}-interaction_config": '{"clave": "canción"}',
            "_continue": "Guardar",
            **changes,
        }

    def test_course_editor_saves_one_activity_and_stays_in_the_course(self):
        url = reverse("admin:courses_courseunit_change", args=[self.unit.pk])
        self.assertContains(self.client.get(url), 'name="_continue"')
        response = self.client.post(url, self._course_form())
        self.assertRedirects(response, url)
        self.lesson.refresh_from_db()
        self.assertEqual(self.lesson.title, "Título corregido")
        self.assertEqual(self.lesson.interaction_config, {"clave": "canción"})
        self.assertContains(self.client.get(url), "canción")

    def test_quiz_question_needs_exactly_one_correct_answer(self):
        question = ModuleQuizQuestion.objects.create(unit=self.unit, text="¿?", order=1)
        url = reverse("admin:courses_modulequizquestion_change", args=[question.pk])
        form = {
            "text": "¿?",
            "unit": self.unit.pk,
            "order": 1,
            "active": "on",
            "options-TOTAL_FORMS": 2,
            "options-INITIAL_FORMS": 0,
            "options-0-label": "Sí",
            "options-0-order": 1,
            "options-1-label": "No",
            "options-1-order": 2,
        }
        self.assertContains(self.client.post(url, form), "Marca una sola respuesta")
        self.assertEqual(
            self.client.post(url, {**form, "options-0-is_correct": "on"}).status_code, 302
        )
        self.assertEqual(question.options.count(), 2)

    def test_results_identify_people_by_their_email(self):
        person = User.objects.create_user("ana.7f3c", email="ana@espe.edu.ec")
        CourseProgress.objects.create(user=person, lesson=Lesson.objects.first(), completed=True)

        response = self.client.get(reverse("admin:courses_courseprogress_changelist"))

        self.assertContains(response, "ana@espe.edu.ec")
        self.assertNotContains(response, "ana.7f3c")

    def test_search_finds_people_courses_and_activities(self):
        response = self.client.get(reverse("admin:search"), {"q": "uno"})
        self.assertContains(response, "Curso uno")
        self.assertContains(response, f"#actividad-{self.lesson.pk}")
        self.assertContains(self.client.get(reverse("admin:search"), {"q": "Pérez"}), "Ana Pérez")


class PanelPagesTests(TestCase):
    PASSWORD = "Clave-Panel-9842!"

    def setUp(self):
        self.admin = User.objects.create_superuser("jefa", password=self.PASSWORD)
        self.client.force_login(self.admin)
        self.resource = OrientationResource.objects.create(name="Línea 1", description="x")

    def test_delete_page_asks_and_offers_a_way_out(self):
        url = reverse("admin:resources_orientationresource_delete", args=[self.resource.pk])
        page = self.client.get(url)
        self.assertContains(page, "¿Eliminar «Línea 1»?")
        self.assertContains(page, "Cancelar")
        self.client.post(url, {"post": "yes"})
        self.assertFalse(OrientationResource.objects.filter(pk=self.resource.pk).exists())

    def test_selected_items_can_be_deleted(self):
        other = OrientationResource.objects.create(name="Línea 2", description="x")
        url = reverse("admin:resources_orientationresource_changelist")
        data = {
            "action": "delete_selected",
            "_selected_action": [self.resource.pk, other.pk],
        }
        self.assertContains(self.client.post(url, data), "¿Eliminar lo seleccionado?")
        self.client.post(url, {**data, "post": "yes"})
        self.assertFalse(OrientationResource.objects.exists())

    def test_history_shows_changes_or_explains_their_absence(self):
        url = reverse("admin:resources_orientationresource_history", args=[self.resource.pk])
        self.assertContains(self.client.get(url), "Sin cambios registrados")
        self.client.post(
            reverse("admin:resources_orientationresource_change", args=[self.resource.pk]),
            {"name": "Línea 3", "description": "x", "country": "Ecuador", "order": 1},
        )
        self.assertContains(self.client.get(url), "jefa")

    def test_password_pages_save_and_return(self):
        new_password = "Otra-Clave-7315!"
        response = self.client.post(
            reverse("admin:password_change"),
            {
                "old_password": self.PASSWORD,
                "new_password1": new_password,
                "new_password2": new_password,
            },
            follow=True,
        )
        self.assertRedirects(response, reverse("admin:index"))
        self.assertContains(response, "Contraseña actualizada.")

        participant = User.objects.create_user("ana", password="Clave-Anterior-9842!")
        change_page = reverse("admin:users_participant_change", args=[participant.pk])
        url = change_page.replace("/change/", "/password/")
        self.assertContains(self.client.get(url), "Repite la contraseña nueva")
        self.client.post(
            url,
            {
                "usable_password": "true",
                "set-password": "",
                "password1": new_password,
                "password2": new_password,
            },
        )
        participant.refresh_from_db()
        self.assertTrue(participant.check_password(new_password))

    def test_logout_returns_to_the_login_page(self):
        response = self.client.post(reverse("admin:logout"), follow=True)
        self.assertContains(response, "Cerraste sesión.")
        self.assertNotIn("_auth_user_id", self.client.session)

    def test_unknown_page_uses_the_panel_design(self):
        response = self.client.get("/admin/no-existe/")
        self.assertContains(response, "Esta página no existe", status_code=404)


class ExportTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.admin = User.objects.create_superuser("jefa", "jefa@example.com", "x")
        cls.user = User.objects.create_user("ana", "ana@example.com", "x")
        cls.unit = CourseUnit.objects.create(title="Curso uno", slug="curso-uno", order=1)

    def setUp(self):
        self.client.force_login(self.admin)

    def download(self, name, query=""):
        response = self.client.get(reverse(f"admin:{name}_export") + query)
        self.assertEqual(response.status_code, 200)
        content = response.content.decode("utf-8-sig")
        self.assertNotIn("ana@example.com", content)
        return list(csv.reader(StringIO(content), delimiter=";"))

    def add_feedback(self, version, score, **values):
        return ParticipantFeedback.objects.create(
            user=self.user,
            app_version=version,
            informed_consent=True,
            **{field: score for _, field in RATINGS},
            **values,
        )

    def test_feedback_respects_the_filters_and_hides_formulas(self):
        self.add_feedback("1.0", 5, open_comment="=HYPERLINK(1)")
        self.add_feedback("2.0", 1)

        rows = self.download("product_validation_participantfeedback", "?app_version=1.0")

        self.assertEqual(len(rows), 2)
        self.assertEqual(rows[1][:9], [f"P-{self.user.pk:05d}", "1.0", *["5"] * 7])
        self.assertEqual(rows[1][9], "'=HYPERLINK(1)")

    def test_feedback_list_shows_mean_median_and_deviation(self):
        for version, score in (("1", 2), ("2", 5), ("3", 5)):
            self.add_feedback(version, score)

        response = self.client.get(
            reverse("admin:product_validation_participantfeedback_changelist")
        )

        self.assertContains(response, "Mediana 5 · DE 1,73")
        self.assertContains(response, 'href="descargar/?"')

    def test_evaluations_include_dimensions_and_each_answer(self):
        question = DiagnosticQuestion.objects.create(text="Uno", dimension="privacy", order=3)
        option = question.options.create(label="Respuesta", weight=2)
        attempt = DiagnosticAttempt.objects.create(user=self.user, completed_at=timezone.now())
        attempt.answers.create(question=question, option=option)
        DiagnosticResult.objects.create(
            attempt=attempt,
            suggested_unit=self.unit,
            profile={"preparation": build_preparation([option])},
        )

        headers, row = self.download("diagnostics_diagnosticattempt")
        data = dict(zip(headers, row))

        self.assertEqual((data["Nivel"], data["Preparación (%)"]), ("Inicial", "33"))
        self.assertEqual(data["Privacidad (%)"], "33")
        self.assertEqual(data["Exposición en redes (%)"], "")
        self.assertEqual(data["P3 Privacidad (0-3)"], "2")

    def test_quizzes_and_text_reviews_can_be_downloaded(self):
        ModuleQuizAttempt.objects.create(
            user=self.user, unit=self.unit, score_percentage=90, passed=True
        )
        TextReview.objects.create(
            user=self.user,
            classification="needs_attention",
            attention_score=0.8125,
            attention_level="high",
            model_version="v",
            character_count=40,
        )

        self.assertEqual(self.download("courses_modulequizattempt")[1][1:4], ["Curso uno", "90", "Sí"])
        self.assertEqual(
            self.download("text_review_textreview")[1][2:5],
            ["Requiere atención", "Alta", "0,8125"],
        )

    def test_only_staff_with_permission_can_download(self):
        url = reverse("admin:product_validation_participantfeedback_export")
        limited = User.objects.create_user("limitada", password="x", is_staff=True)
        self.client.force_login(limited)
        self.assertEqual(self.client.get(url).status_code, 403)
        self.client.force_login(self.user)
        self.assertEqual(self.client.get(url).status_code, 302)
