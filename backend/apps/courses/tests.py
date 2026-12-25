import os
from datetime import timedelta
from io import StringIO
from pathlib import Path
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.core.management import call_command
from django.test import SimpleTestCase, TestCase, override_settings
from django.utils import timezone
from reportlab.graphics.barcode.qr import QrCodeWidget
from rest_framework.test import APITestCase

from apps.administration.models import SeedRecord
from apps.diagnostics.models import DiagnosticAttempt, DiagnosticResult
from initial_data.catalog.course_units import COURSE_UNITS

from .documents.certificate import COURSE_CERTIFICATE_THEMES
from .models import (
    Certificate,
    CourseProgress,
    CourseUnit,
    Lesson,
    ModuleQuizAttempt,
    ModuleQuizOption,
    ModuleQuizQuestion,
)


class CourseCatalogTests(SimpleTestCase):
    def test_every_course_has_a_distinct_certificate_color(self):
        course_slugs = {unit["slug"] for unit in COURSE_UNITS}
        self.assertEqual(set(COURSE_CERTIFICATE_THEMES), course_slugs)
        primary_colors = {
            theme[0] for theme in COURSE_CERTIFICATE_THEMES.values()
        }
        self.assertEqual(len(primary_colors), len(course_slugs))

    def test_picking_the_longest_answer_does_not_pass_a_final_assessment(self):
        for unit in COURSE_UNITS:
            longest_is_correct = sum(
                len(question["options"][question["correct_index"]])
                == max(len(option) for option in question["options"])
                for question in unit["quiz"]
            )
            with self.subTest(course=unit["slug"]):
                self.assertLess(longest_is_correct, len(unit["quiz"]) * 0.8)

    def test_every_course_contains_two_modules_with_four_activities_each(self):
        expected_types = {
            "video",
            "guided",
            "decision",
            "matching",
            "practice",
            "classification",
            "toolkit",
            "completion",
            "safety_plan",
        }
        self.assertEqual(len(COURSE_UNITS), 5)
        for unit in COURSE_UNITS:
            learning_items = unit["learning_items"]
            self.assertEqual(len(learning_items), 10)
            self.assertEqual(
                {item["interaction_type"] for item in learning_items},
                expected_types,
                msg=unit["slug"],
            )
            video_indexes = [
                index
                for index, item in enumerate(learning_items)
                if item["interaction_type"] == "video"
            ]
            self.assertEqual(video_indexes, [0, 5], msg=unit["slug"])
            for video_index in video_indexes:
                config = learning_items[video_index]["interaction_config"]
                self.assertEqual(config["source_country"], "Ecuador")
                self.assertEqual(config["source_label"], "Producción original CiberSegura")
                self.assertTrue(config["video_url"].startswith("/assets/course-videos/narrative/videos/"))
                self.assertTrue(config["poster_url"].startswith("/assets/course-videos/narrative/posters/"))
                self.assertTrue(config["captions_url"].startswith("/assets/course-videos/narrative/captions/"))
                for asset_key in ("video_url", "poster_url", "captions_url"):
                    asset_path = (
                        Path(__file__).resolve().parents[3]
                        / "frontend"
                        / "public"
                        / config[asset_key].removeprefix("/")
                    )
                    self.assertTrue(asset_path.is_file(), msg=str(asset_path))
                module_end = next(
                    (
                        index
                        for index in video_indexes
                        if index > video_index
                    ),
                    len(learning_items),
                )
                module_activities = learning_items[video_index + 1 : module_end]
                self.assertEqual(len(module_activities), 4, msg=unit["slug"])
                self.assertTrue(
                    all(item["interaction_type"] != "video" for item in module_activities),
                    msg=unit["slug"],
                )
            first_module_types = {
                item["interaction_type"] for item in learning_items[1:5]
            }
            second_module_types = {
                item["interaction_type"] for item in learning_items[6:10]
            }
            self.assertEqual(
                first_module_types,
                {"guided", "decision", "matching", "practice"},
                msg=unit["slug"],
            )
            self.assertEqual(
                second_module_types,
                {"classification", "toolkit", "completion", "safety_plan"},
                msg=unit["slug"],
            )
            self.assertTrue(
                first_module_types.isdisjoint(second_module_types),
                msg=unit["slug"],
            )

    def test_every_visual_lab_contains_three_valid_application_cases(self):
        for unit in COURSE_UNITS:
            guided = next(
                item
                for item in unit["learning_items"]
                if item["interaction_type"] == "guided"
            )
            cards = guided["interaction_config"]["cards"]
            self.assertEqual(len(cards), 3, msg=unit["slug"])
            self.assertEqual(
                len({card["id"] for card in cards}),
                len(cards),
                msg=unit["slug"],
            )
            for card in cards:
                self.assertTrue(card["prompt"], msg=unit["slug"])
                self.assertTrue(card["body"], msg=unit["slug"])
                self.assertEqual(len(card["options"]), 2, msg=unit["slug"])
                self.assertEqual(
                    sum(option.get("recommended") is True for option in card["options"]),
                    1,
                    msg=f'{unit["slug"]}: {card["id"]}',
                )

    def test_every_decision_simulation_teaches_recovery_for_each_path(self):
        for unit in COURSE_UNITS:
            decision = next(
                item
                for item in unit["learning_items"]
                if item["interaction_type"] == "decision"
            )
            paths = decision["interaction_config"]["options"]
            self.assertEqual(len(paths), 3, msg=unit["slug"])
            self.assertEqual(
                sum(path.get("recommended") is True for path in paths),
                1,
                msg=unit["slug"],
            )
            for path in paths:
                self.assertTrue(path["follow_up_prompt"], msg=unit["slug"])
                self.assertTrue(path["principle"], msg=unit["slug"])
                recoveries = path["follow_up_options"]
                self.assertEqual(len(recoveries), 2, msg=unit["slug"])
                self.assertEqual(
                    sum(option.get("recommended") is True for option in recoveries),
                    1,
                    msg=f'{unit["slug"]}: {path["id"]}',
                )

    def test_units_have_specific_quizzes_and_no_free_text_interactions(self):
        question_sets = []
        allowed_visuals = {
            "pause",
            "document",
            "support",
            "compass",
            "stop",
            "chat",
            "help",
            "lock",
            "report",
            "observe",
            "university",
            "emergency",
        }
        allowed_config_keys = {
            "cards",
            "options",
            "application_slots",
            "items",
            "categories",
            "completion_message",
            "completion_feedback",
            "privacy_note",
            "video_url",
            "poster_url",
            "captions_url",
            "video_title",
            "source_label",
            "source_country",
        }
        for unit in COURSE_UNITS:
            self.assertEqual(len(unit["quiz"]), 10, msg=unit["slug"])
            self.assertEqual(
                len({question["text"] for question in unit["quiz"]}),
                10,
                msg=unit["slug"],
            )
            for question in unit["quiz"]:
                self.assertEqual(len(question["options"]), 3, msg=question["text"])
                self.assertIn(question["correct_index"], range(3), msg=question["text"])
            question_sets.append(tuple(question["text"] for question in unit["quiz"]))
            for item in unit["learning_items"]:
                self.assertTrue(
                    set(item["interaction_config"]).issubset(allowed_config_keys)
                )
                if item["interaction_type"] == "safety_plan":
                    puzzle_items = item["interaction_config"]["items"]
                    self.assertEqual(len(puzzle_items), 4)
                    self.assertNotIn("video", item["summary"].lower())
                    self.assertNotIn("video", item["interaction_prompt"].lower())
                    self.assertTrue(
                        all(
                            puzzle_item.get("visual") in allowed_visuals
                            for puzzle_item in puzzle_items
                        )
                    )
                if item["interaction_type"] == "completion":
                    application_slots = item["interaction_config"]["application_slots"]
                    self.assertEqual(len(application_slots), 3, msg=unit["slug"])
                    self.assertNotIn("video", item["interaction_prompt"].lower())
                    option_ids = []
                    for slot in application_slots:
                        self.assertEqual(len(slot["options"]), 2)
                        self.assertEqual(
                            sum(
                                option.get("recommended") is True
                                for option in slot["options"]
                            ),
                            1,
                        )
                        self.assertTrue(
                            all(len(option["label"]) <= 50 for option in slot["options"])
                        )
                        option_ids.extend(option["id"] for option in slot["options"])
                    self.assertEqual(len(option_ids), len(set(option_ids)))
        self.assertEqual(len(set(question_sets)), len(COURSE_UNITS))


class CourseContentSynchronizationTests(TestCase):
    @staticmethod
    def _seed_catalog():
        with patch.dict(
            os.environ,
            {
                "DEMO_USER_PASSWORD": "DemoSinPredecir2026!",
                "DEMO_ADMIN_PASSWORD": "AdminSinPredecir2026!",
            },
        ):
            call_command("seed_initial_data", stdout=StringIO())

    @staticmethod
    def _forget_previous_load():
        """Deja la base como si el contenido viniera de un catálogo anterior."""
        SeedRecord.objects.all().delete()

    def test_seed_invalidates_progress_when_a_learning_activity_changes(self):
        user = get_user_model().objects.create_user(
            "participante-con-avance",
            password="TestSegura2026!",
        )
        unit = CourseUnit.objects.create(
            title="Contenido anterior",
            slug="contenido-anterior",
            description="Contenido anterior",
            order=1,
        )
        lesson = Lesson.objects.create(
            unit=unit,
            order=1,
            title="Video anterior",
            summary="Resumen anterior",
            content="Contenido anterior",
        )
        CourseProgress.objects.create(user=user, lesson=lesson, completed=True)
        ModuleQuizAttempt.objects.create(
            user=user,
            unit=unit,
            score_percentage=100,
            passed=True,
        )
        Certificate.objects.create(
            user=user,
            unit=unit,
            verification_code="CURSO-ANTERIOR",
        )

        self._seed_catalog()

        self.assertFalse(CourseProgress.objects.filter(user=user).exists())
        self.assertFalse(ModuleQuizAttempt.objects.filter(user=user).exists())
        self.assertFalse(Certificate.objects.filter(user=user).exists())

    def test_seed_keeps_progress_when_only_the_wording_changes(self):
        self._seed_catalog()
        user = get_user_model().objects.get(username="demo")
        lesson = Lesson.objects.get(unit__slug="acoso-vertical", interaction_type="matching")
        CourseProgress.objects.create(user=user, lesson=lesson, completed=True)
        config = lesson.interaction_config
        config["items"][0]["label"] = "Texto anterior de la señal"
        lesson.title = "Título anterior"
        lesson.interaction_prompt = "Enunciado anterior"
        lesson.interaction_config = config
        lesson.save()

        self._forget_previous_load()
        self._seed_catalog()

        lesson.refresh_from_db()
        self.assertNotEqual(lesson.title, "Título anterior")
        self.assertTrue(CourseProgress.objects.filter(user=user, lesson=lesson).exists())

    def test_seed_invalidates_progress_when_the_correct_answer_changes(self):
        self._seed_catalog()
        user = get_user_model().objects.get(username="demo")
        lesson = Lesson.objects.get(unit__slug="acoso-vertical", interaction_type="practice")
        CourseProgress.objects.create(user=user, lesson=lesson, completed=True)
        config = lesson.interaction_config
        for option in config["options"]:
            option["recommended"] = not option.get("recommended", False)
        lesson.interaction_config = config
        lesson.save()

        self._forget_previous_load()
        self._seed_catalog()

        self.assertFalse(CourseProgress.objects.filter(user=user, lesson=lesson).exists())

    def _approve_course(self):
        user = get_user_model().objects.get(username="demo")
        unit = CourseUnit.objects.get(slug="acoso-vertical")
        ModuleQuizAttempt.objects.create(
            user=user, unit=unit, score_percentage=100, passed=True
        )
        Certificate.objects.create(
            user=user, unit=unit, verification_code="BANCO-ANTERIOR"
        )
        return user, unit

    def test_seed_keeps_attempts_when_only_the_quiz_wording_changes(self):
        self._seed_catalog()
        user, unit = self._approve_course()
        question = unit.quiz_questions.filter(active=True).order_by("order").first()
        question.text = "Redacción anterior"
        question.save(update_fields=["text"])
        option = question.options.first()
        option.label = "Respuesta con la redacción anterior"
        option.save(update_fields=["label"])

        self._forget_previous_load()
        self._seed_catalog()

        question.refresh_from_db()
        self.assertNotEqual(question.text, "Redacción anterior")
        self.assertTrue(ModuleQuizAttempt.objects.filter(user=user, unit=unit).exists())
        self.assertTrue(Certificate.objects.filter(user=user, unit=unit).exists())

    def test_seed_invalidates_attempts_when_a_correct_answer_changes(self):
        self._seed_catalog()
        user, unit = self._approve_course()
        question = unit.quiz_questions.filter(active=True).order_by("order").first()
        for option in question.options.all():
            option.is_correct = not option.is_correct
            option.save(update_fields=["is_correct"])

        self._forget_previous_load()
        self._seed_catalog()

        self.assertFalse(ModuleQuizAttempt.objects.filter(user=user, unit=unit).exists())
        self.assertFalse(Certificate.objects.filter(user=user, unit=unit).exists())
        self.assertEqual(unit.quiz_questions.filter(active=True).count(), 10)

    def test_seed_links_questions_to_modules_and_respects_the_panel(self):
        self._seed_catalog()
        questions = ModuleQuizQuestion.objects.filter(active=True)
        self.assertFalse(questions.filter(module_number__isnull=True).exists())
        question = questions.filter(module_number=1).first()
        question.module_number = 2
        question.save()
        self._seed_catalog()
        question.refresh_from_db()
        self.assertEqual(question.module_number, 2)

    def test_quiz_asks_about_the_topic_and_not_about_the_videos(self):
        for unit in COURSE_UNITS:
            for question in unit["quiz"]:
                self.assertNotRegex(
                    " ".join((question["text"], *question["options"])),
                    r"\b([Vv]ideos?|Ana|Mateo|Killa|Sam|Diego)\b",
                )


class CourseProgressTests(APITestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            "demo", password="TestSegura2026!"
        )
        self.client.force_authenticate(self.user)
        self.assigned_unit = CourseUnit.objects.create(
            title="Ruta asignada", slug="ruta-asignada", description="Asignada", order=1
        )
        self.other_unit = CourseUnit.objects.create(
            title="Otra ruta", slug="otra-ruta", description="Otra", order=2
        )
        self.unassigned_unit = CourseUnit.objects.create(
            title="Ruta no asignada",
            slug="ruta-no-asignada",
            description="No asignada",
            order=3,
        )
        self.lesson = Lesson.objects.create(
            unit=self.assigned_unit, title="Lección", summary="Resumen", content="Contenido"
        )
        self.other_lesson = Lesson.objects.create(
            unit=self.other_unit,
            title="Segunda lección asignada",
            summary="Resumen",
            content="Contenido",
        )
        self.unassigned_lesson = Lesson.objects.create(
            unit=self.unassigned_unit,
            title="Lección ajena",
            summary="Resumen",
            content="Contenido",
        )
        attempt = DiagnosticAttempt.objects.create(
            user=self.user, completed_at=timezone.now()
        )
        DiagnosticResult.objects.create(
            attempt=attempt,
            suggested_unit=self.assigned_unit,
            maximum_score=10,
            scores={str(self.assigned_unit.id): 10},
            profile={
                "recommended_unit_ids": [self.assigned_unit.id, self.other_unit.id],
                "route_type": "prioritized",
                "dimensions": [
                    {"unit_id": self.assigned_unit.id, "priority": 1},
                    {"unit_id": self.other_unit.id, "priority": 2},
                ],
            },
        )
        self.quiz_questions = []
        for order in range(1, 11):
            question = ModuleQuizQuestion.objects.create(
                unit=self.assigned_unit, text=f"Pregunta {order}", order=order
            )
            correct = ModuleQuizOption.objects.create(
                question=question, label="Correcta", is_correct=True, order=1
            )
            wrong = ModuleQuizOption.objects.create(
                question=question, label="Incorrecta", is_correct=False, order=2
            )
            self.quiz_questions.append((question, correct, wrong))

    def _complete_previous_lessons(self, lesson):
        for previous in Lesson.objects.filter(unit=lesson.unit).exclude(id=lesson.id):
            if (previous.order, previous.id) < (lesson.order, lesson.id):
                CourseProgress.objects.update_or_create(
                    user=self.user,
                    lesson=previous,
                    defaults={"completed": True, "completed_at": timezone.now()},
                )

    def test_course_returns_all_prioritized_modules_in_profile_order(self):
        response = self.client.get("/api/courses/units/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            [unit["id"] for unit in response.data],
            [self.assigned_unit.id, self.other_unit.id],
        )
        self.assertEqual([unit["priority"] for unit in response.data], [1, 2])

    def test_complete_lesson(self):
        response = self.client.post(f"/api/courses/lessons/{self.lesson.id}/complete/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["progress"], 100)

    def test_can_complete_a_lesson_in_a_secondary_prioritized_module(self):
        response = self.client.post(
            f"/api/courses/lessons/{self.other_lesson.id}/complete/"
        )
        self.assertEqual(response.status_code, 200)

    def test_cannot_complete_a_lesson_outside_prioritized_modules(self):
        response = self.client.post(
            f"/api/courses/lessons/{self.unassigned_lesson.id}/complete/"
        )
        self.assertEqual(response.status_code, 404)

    def test_completion_rejects_non_boolean_value(self):
        response = self.client.post(
            f"/api/courses/lessons/{self.lesson.id}/complete/",
            {"completed": "false"},
            format="json",
        )
        self.assertEqual(response.status_code, 400)

    def test_consequence_puzzle_requires_exploring_every_path(self):
        activity = Lesson.objects.create(
            unit=self.assigned_unit,
            title="Actividad",
            summary="Simulación",
            content="Caso",
            interaction_type=Lesson.InteractionType.DECISION,
            order=2,
            interaction_config={
                "options": [
                    {
                        "id": "reportar",
                        "label": "Reportar",
                        "feedback": "Bien",
                        "recommended": True,
                    }
                ]
            },
        )
        self._complete_previous_lessons(activity)
        invalid = self.client.post(f"/api/courses/lessons/{activity.id}/complete/")
        self.assertEqual(invalid.status_code, 400)
        malformed = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {"interaction_response": ["reportar"]},
            format="json",
        )
        self.assertEqual(malformed.status_code, 400)
        incomplete = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {
                "interaction_response": {
                    "selected_items": [],
                    "private_story": "Este dato no debe almacenarse",
                }
            },
            format="json",
        )
        self.assertEqual(incomplete.status_code, 400)
        explored_without_choice = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {
                "interaction_response": {
                    "selected_items": ["reportar"],
                    "private_story": "Este dato no debe almacenarse",
                }
            },
            format="json",
        )
        self.assertEqual(explored_without_choice.status_code, 400)
        valid = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {
                "interaction_response": {
                    "selected_items": ["reportar"],
                    "chosen_option": "reportar",
                    "private_story": "Este dato no debe almacenarse",
                }
            },
            format="json",
        )
        self.assertEqual(valid.status_code, 200)
        progress = CourseProgress.objects.get(user=self.user, lesson=activity)
        self.assertEqual(
            progress.interaction_response,
            {"selected_items": ["reportar"], "chosen_option": "reportar"},
        )

    def test_decision_simulation_requires_resolving_every_consequence(self):
        activity = Lesson.objects.create(
            unit=self.assigned_unit,
            title="Simulación de decisiones",
            summary="Prevención y recuperación",
            content="Caso aplicado",
            interaction_type=Lesson.InteractionType.DECISION,
            order=3,
            interaction_config={
                "options": [
                    {
                        "id": "pausar",
                        "label": "Pausar",
                        "feedback": "Conserva opciones",
                        "recommended": True,
                        "follow_up_options": [
                            {"id": "plan", "label": "Crear un plan", "recommended": True},
                            {"id": "delegar", "label": "Delegar todo"},
                        ],
                    },
                    {
                        "id": "reaccionar",
                        "label": "Reaccionar",
                        "feedback": "Escala el riesgo",
                        "follow_up_options": [
                            {"id": "detener", "label": "Detener", "recommended": True},
                            {"id": "insistir", "label": "Insistir"},
                        ],
                    },
                ]
            },
        )
        self._complete_previous_lessons(activity)
        wrong_recovery = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {
                "interaction_response": {
                    "selected_items": ["pausar", "reaccionar"],
                    "classifications": {"pausar": "plan", "reaccionar": "insistir"},
                    "chosen_option": "pausar",
                }
            },
            format="json",
        )
        self.assertEqual(wrong_recovery.status_code, 400)

        valid = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {
                "interaction_response": {
                    "selected_items": ["pausar", "reaccionar"],
                    "classifications": {"pausar": "plan", "reaccionar": "detener"},
                    "chosen_option": "pausar",
                    "private_story": "No debe almacenarse",
                }
            },
            format="json",
        )
        self.assertEqual(valid.status_code, 200)
        progress = CourseProgress.objects.get(user=self.user, lesson=activity)
        self.assertEqual(
            progress.interaction_response,
            {
                "selected_items": ["pausar", "reaccionar"],
                "classifications": {"pausar": "plan", "reaccionar": "detener"},
                "chosen_option": "pausar",
            },
        )

    def test_matching_puzzle_requires_every_correct_connection(self):
        matching = Lesson.objects.create(
            unit=self.assigned_unit,
            title="Puzzle de conexiones",
            summary="Señales observables",
            content="Conecta cada señal",
            interaction_type=Lesson.InteractionType.MATCHING,
            order=2,
            interaction_config={
                "items": [
                    {"id": "contexto", "label": "Conservar el contexto"},
                    {"id": "apoyo", "label": "Buscar apoyo"},
                ],
                "completion_feedback": "Lista completada",
            },
        )
        self._complete_previous_lessons(matching)
        incomplete = self.client.post(
            f"/api/courses/lessons/{matching.id}/complete/",
            {"interaction_response": {"matches": {"contexto": "apoyo"}}},
            format="json",
        )
        self.assertEqual(incomplete.status_code, 400)

        valid = self.client.post(
            f"/api/courses/lessons/{matching.id}/complete/",
            {
                "interaction_response": {
                    "matches": {"apoyo": "apoyo", "contexto": "contexto"},
                    "student_name": "No guardar",
                }
            },
            format="json",
        )
        self.assertEqual(valid.status_code, 200)
        self.assertEqual(valid.data["feedback"], "Lista completada")
        progress = CourseProgress.objects.get(user=self.user, lesson=matching)
        self.assertEqual(
            progress.interaction_response,
            {"matches": {"contexto": "contexto", "apoyo": "apoyo"}},
        )

    def test_classification_puzzle_requires_every_card_in_its_group(self):
        activity = Lesson.objects.create(
            unit=self.assigned_unit,
            title="Tablero de clasificación",
            summary="Clasifica las acciones",
            content="Distingue dos funciones",
            interaction_type=Lesson.InteractionType.CLASSIFICATION,
            order=2,
            interaction_config={
                "items": [
                    {"id": "preguntar", "category": "informar"},
                    {"id": "elegir", "category": "decidir"},
                ],
                "completion_feedback": "Tablero completado",
            },
        )
        self._complete_previous_lessons(activity)
        incorrect = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {"interaction_response": {"classifications": {"preguntar": "decidir", "elegir": "informar"}}},
            format="json",
        )
        self.assertEqual(incorrect.status_code, 400)
        valid = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {"interaction_response": {"classifications": {"preguntar": "informar", "elegir": "decidir"}}},
            format="json",
        )
        self.assertEqual(valid.status_code, 200)
        self.assertEqual(valid.data["feedback"], "Tablero completado")

    def test_toolkit_puzzle_rejects_distractors(self):
        activity = Lesson.objects.create(
            unit=self.assigned_unit,
            title="Constructor de herramientas",
            summary="Construye el kit",
            content="Elige herramientas protectoras",
            interaction_type=Lesson.InteractionType.TOOLKIT,
            order=2,
            interaction_config={
                "items": [
                    {"id": "apoyo", "recommended": True},
                    {"id": "registro", "recommended": True},
                    {"id": "publicar", "recommended": False},
                ],
                "completion_feedback": "Kit completado",
            },
        )
        self._complete_previous_lessons(activity)
        incorrect = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {"interaction_response": {"selected_items": ["apoyo", "publicar"]}},
            format="json",
        )
        self.assertEqual(incorrect.status_code, 400)
        valid = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {"interaction_response": {"selected_items": ["registro", "apoyo"]}},
            format="json",
        )
        self.assertEqual(valid.status_code, 200)
        progress = CourseProgress.objects.get(user=self.user, lesson=activity)
        self.assertEqual(progress.interaction_response, {"selected_items": ["apoyo", "registro"]})

    def test_completion_puzzle_accepts_only_the_protective_piece(self):
        activity = Lesson.objects.create(
            unit=self.assigned_unit,
            title="Completa la regla",
            summary="Elige una pieza",
            content="Completa una idea del video",
            interaction_type=Lesson.InteractionType.COMPLETION,
            order=2,
            interaction_config={
                "options": [
                    {"id": "exponer", "recommended": False},
                    {"id": "consultar", "recommended": True},
                ]
            },
        )
        self._complete_previous_lessons(activity)
        incorrect = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {"interaction_response": {"chosen_option": "exponer"}},
            format="json",
        )
        self.assertEqual(incorrect.status_code, 400)
        valid = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {"interaction_response": {"chosen_option": "consultar"}},
            format="json",
        )
        self.assertEqual(valid.status_code, 200)
        progress = CourseProgress.objects.get(user=self.user, lesson=activity)
        self.assertEqual(progress.interaction_response, {"chosen_option": "consultar"})

    def test_application_puzzle_requires_one_correct_piece_per_slot(self):
        activity = Lesson.objects.create(
            unit=self.assigned_unit,
            title="Construye una respuesta",
            summary="Combina tres partes",
            content="Aplica el aprendizaje a un caso nuevo",
            interaction_type=Lesson.InteractionType.COMPLETION,
            order=3,
            interaction_config={
                "application_slots": [
                    {
                        "id": "hecho",
                        "options": [
                            {"id": "preciso", "recommended": True},
                            {"id": "suposicion", "recommended": False},
                        ],
                    },
                    {
                        "id": "accion",
                        "options": [
                            {"id": "canal", "recommended": True},
                            {"id": "codigo", "recommended": False},
                        ],
                    },
                ],
                "completion_feedback": "Respuesta construida",
            },
        )
        self._complete_previous_lessons(activity)
        incorrect = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {"interaction_response": {"selected_items": ["preciso", "codigo"]}},
            format="json",
        )
        self.assertEqual(incorrect.status_code, 400)
        valid = self.client.post(
            f"/api/courses/lessons/{activity.id}/complete/",
            {"interaction_response": {"selected_items": ["preciso", "canal"]}},
            format="json",
        )
        self.assertEqual(valid.status_code, 200)
        progress = CourseProgress.objects.get(user=self.user, lesson=activity)
        self.assertEqual(
            progress.interaction_response,
            {"selected_items": ["preciso", "canal"]},
        )

    def test_video_requires_watch_confirmation_without_storing_free_text(self):
        video = Lesson.objects.create(
            unit=self.assigned_unit,
            title="Microvideo",
            summary="Resumen",
            content="Contenido",
            interaction_type=Lesson.InteractionType.VIDEO,
            order=2,
            interaction_config={
                "video_url": "/assets/course-videos/narrative/videos/example.mp4",
            },
        )
        self._complete_previous_lessons(video)
        invalid = self.client.post(f"/api/courses/lessons/{video.id}/complete/")
        self.assertEqual(invalid.status_code, 400)

        valid = self.client.post(
            f"/api/courses/lessons/{video.id}/complete/",
            {
                "interaction_response": {
                    "watched": True,
                    "personal_detail": "No guardar",
                }
            },
            format="json",
        )
        self.assertEqual(valid.status_code, 200)
        progress = CourseProgress.objects.get(user=self.user, lesson=video)
        self.assertEqual(progress.interaction_response, {"watched": True})

    def test_ordering_puzzle_requires_the_exact_safe_sequence(self):
        puzzle = Lesson.objects.create(
            unit=self.assigned_unit,
            title="Puzzle de secuencia segura",
            summary="Ordena los pasos",
            content="Aprende una respuesta gradual",
            interaction_type=Lesson.InteractionType.SAFETY_PLAN,
            order=3,
            interaction_config={
                "items": [
                    {"id": "pausa", "label": "Hacer una pausa"},
                    {"id": "evidencia", "label": "Conservar hechos"},
                    {"id": "apoyo", "label": "Buscar apoyo"},
                ],
                "completion_feedback": "Secuencia aprendida",
            },
        )
        self._complete_previous_lessons(puzzle)
        incorrect = self.client.post(
            f"/api/courses/lessons/{puzzle.id}/complete/",
            {"interaction_response": {"selected_items": ["apoyo", "evidencia", "pausa"]}},
            format="json",
        )
        self.assertEqual(incorrect.status_code, 400)

        valid = self.client.post(
            f"/api/courses/lessons/{puzzle.id}/complete/",
            {
                "interaction_response": {
                    "selected_items": ["pausa", "evidencia", "apoyo"],
                    "private_story": "No debe guardarse",
                }
            },
            format="json",
        )
        self.assertEqual(valid.status_code, 200)
        self.assertEqual(valid.data["feedback"], "Secuencia aprendida")
        progress = CourseProgress.objects.get(user=self.user, lesson=puzzle)
        self.assertEqual(
            progress.interaction_response,
            {"selected_items": ["pausa", "evidencia", "apoyo"]},
        )

    def test_visual_case_lab_validates_all_decisions_and_ignores_personal_content(self):
        puzzle = Lesson.objects.create(
            unit=self.assigned_unit,
            title="Laboratorio visual",
            summary="Aplica principios",
            content="Decide sobre situaciones nuevas",
            interaction_type=Lesson.InteractionType.GUIDED,
            order=4,
            interaction_config={
                "cards": [
                    {
                        "id": "audiencia",
                        "options": [
                            {"id": "consultar", "recommended": True},
                            {"id": "publicar"},
                        ],
                    },
                    {
                        "id": "retiro",
                        "options": [
                            {"id": "retirar", "recommended": True},
                            {"id": "mantener"},
                        ],
                    },
                ],
                "completion_message": "Principios aplicados",
            },
        )
        self._complete_previous_lessons(puzzle)
        incorrect = self.client.post(
            f"/api/courses/lessons/{puzzle.id}/complete/",
            {
                "interaction_response": {
                    "classifications": {
                        "audiencia": "publicar",
                        "retiro": "retirar",
                    }
                }
            },
            format="json",
        )
        self.assertEqual(incorrect.status_code, 400)

        valid = self.client.post(
            f"/api/courses/lessons/{puzzle.id}/complete/",
            {
                "interaction_response": {
                    "classifications": {
                        "audiencia": "consultar",
                        "retiro": "retirar",
                    },
                    "free_text": "Información privada",
                }
            },
            format="json",
        )
        self.assertEqual(valid.status_code, 200)
        self.assertEqual(valid.data["feedback"], "Principios aplicados")
        progress = CourseProgress.objects.get(user=self.user, lesson=puzzle)
        self.assertEqual(
            progress.interaction_response,
            {
                "classifications": {
                    "audiencia": "consultar",
                    "retiro": "retirar",
                }
            },
        )

    def test_certificate_list_keeps_those_from_previous_routes(self):
        self.unassigned_lesson.interaction_config = {"poster_url": "/portada.jpg"}
        self.unassigned_lesson.save()
        other_user = get_user_model().objects.create_user("otra")
        Certificate.objects.create(
            user=self.user, unit=self.unassigned_unit, verification_code="ANTERIOR"
        )
        Certificate.objects.create(
            user=self.user, unit=self.assigned_unit, verification_code="ACTUAL"
        )
        Certificate.objects.create(
            user=other_user, unit=self.other_unit, verification_code="AJENO"
        )

        response = self.client.get("/api/courses/certificates/")

        self.assertEqual(response.status_code, 200)
        certificates = response.data["certificates"]
        self.assertEqual(
            [item["verification_code"] for item in certificates], ["ACTUAL", "ANTERIOR"]
        )
        self.assertEqual(certificates[0]["poster_url"], "")
        self.assertEqual(certificates[1]["poster_url"], "/portada.jpg")
        self.assertTrue(response.data["has_pending_course"])

        Certificate.objects.create(
            user=self.user, unit=self.other_unit, verification_code="ULTIMO"
        )
        response = self.client.get("/api/courses/certificates/")
        self.assertFalse(response.data["has_pending_course"])

    def test_certificate_list_is_available_before_the_diagnostic(self):
        self.client.force_authenticate(get_user_model().objects.create_user("nueva"))
        response = self.client.get("/api/courses/certificates/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.data, {"certificates": [], "has_pending_course": False}
        )

    def test_certificate_list_requires_a_session(self):
        self.client.force_authenticate(None)
        response = self.client.get("/api/courses/certificates/")
        self.assertEqual(response.status_code, 401)

    def test_quiz_is_locked_until_learning_items_are_complete(self):
        response = self.client.post(
            "/api/courses/quiz/submit/",
            {"unit_id": self.assigned_unit.id, "answers": []},
            format="json",
        )
        self.assertEqual(response.status_code, 403)

    def test_passing_quiz_generates_verifiable_pdf_certificate(self):
        self.client.post(f"/api/courses/lessons/{self.lesson.id}/complete/")
        answers = []
        for index, (question, correct, wrong) in enumerate(self.quiz_questions):
            answers.append(
                {
                    "question_id": question.id,
                    "option_id": correct.id if index < 8 else wrong.id,
                }
            )
        response = self.client.post(
            "/api/courses/quiz/submit/",
            {"unit_id": self.assigned_unit.id, "answers": answers},
            format="json",
        )
        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.data["passed"])
        self.assertEqual(response.data["score_percentage"], 80)
        code = response.data["certificate"]["verification_code"]
        self.assertTrue(Certificate.objects.filter(verification_code=code).exists())

        with patch(
            "apps.courses.documents.certificate.QrCodeWidget", wraps=QrCodeWidget
        ) as qr_code, override_settings(FRONTEND_URL="https://cibersegura.example/"):
            download = self.client.get(f"/api/courses/certificates/{code}/download/")
        qr_code.assert_called_once_with(
            f"https://cibersegura.example/verificar-certificado/{code}"
        )
        self.assertEqual(download.status_code, 200)
        self.assertEqual(download["Content-Type"], "application/pdf")
        self.assertTrue(download.content.startswith(b"%PDF"))
        self.assertGreater(len(download.content), 5_000)

        self.client.force_authenticate(user=None)
        verification = self.client.get(f"/api/courses/certificates/verify/{code}/")
        self.assertEqual(verification.status_code, 200)
        self.assertTrue(verification.data["valid"])

    def test_lessons_must_be_completed_in_order(self):
        next_lesson = Lesson.objects.create(
            unit=self.assigned_unit,
            title="Siguiente",
            summary="Resumen",
            content="Contenido",
            order=5,
        )
        blocked = self.client.post(f"/api/courses/lessons/{next_lesson.id}/complete/")
        self.assertEqual(blocked.status_code, 409)
        self.assertFalse(
            CourseProgress.objects.filter(user=self.user, lesson=next_lesson).exists()
        )

        self.client.post(f"/api/courses/lessons/{self.lesson.id}/complete/")
        allowed = self.client.post(f"/api/courses/lessons/{next_lesson.id}/complete/")
        self.assertEqual(allowed.status_code, 200)

    def _submit_quiz(self, correct_answers):
        answers = [
            {
                "question_id": question.id,
                "option_id": correct.id if index < correct_answers else wrong.id,
            }
            for index, (question, correct, wrong) in enumerate(self.quiz_questions)
        ]
        return self.client.post(
            "/api/courses/quiz/submit/",
            {"unit_id": self.assigned_unit.id, "answers": answers},
            format="json",
        )

    @override_settings(COURSE_QUIZ_MAX_FAILED_ATTEMPTS=3, COURSE_QUIZ_RETRY_MINUTES=30)
    def test_quiz_limits_consecutive_failed_attempts(self):
        self.client.post(f"/api/courses/lessons/{self.lesson.id}/complete/")
        for _ in range(3):
            self.assertEqual(self._submit_quiz(correct_answers=5).status_code, 201)

        limited = self._submit_quiz(correct_answers=10)
        self.assertEqual(limited.status_code, 429)
        self.assertIn("30 minutos", limited.data["detail"])
        self.assertFalse(Certificate.objects.filter(user=self.user).exists())

        ModuleQuizAttempt.objects.filter(user=self.user).update(
            created_at=timezone.now() - timedelta(minutes=31)
        )
        retry = self._submit_quiz(correct_answers=10)
        self.assertEqual(retry.status_code, 201)
        self.assertTrue(retry.data["passed"])

    @override_settings(COURSE_QUIZ_MAX_FAILED_ATTEMPTS=2, COURSE_QUIZ_RETRY_MINUTES=30)
    def test_failed_quiz_reports_modules_to_review_and_remaining_attempts(self):
        self.client.post(f"/api/courses/lessons/{self.lesson.id}/complete/")
        for index, (question, _, _) in enumerate(self.quiz_questions):
            question.module_number = 1 if index < 5 else 2
            question.save()

        def latest_quiz():
            units = self.client.get("/api/courses/units/").data
            return next(u for u in units if u["id"] == self.assigned_unit.id)["latest_quiz"]

        self._submit_quiz(correct_answers=6)
        first = latest_quiz()
        self.assertEqual(
            first["module_scores"],
            [
                {"module": 1, "correct": 5, "total": 5},
                {"module": 2, "correct": 1, "total": 5},
            ],
        )
        self.assertEqual(first["attempts_left"], 1)
        self.assertIsNone(first["retry_at"])

        self._submit_quiz(correct_answers=6)
        second = latest_quiz()
        self.assertEqual(second["attempts_left"], 0)
        self.assertGreater(second["retry_at"], timezone.now())


class CourseRequiresDiagnosticTests(APITestCase):
    def test_course_requires_a_completed_diagnostic(self):
        user = get_user_model().objects.create_user(
            "demo", password="TestSegura2026!"
        )
        self.client.force_authenticate(user)
        response = self.client.get("/api/courses/units/")
        self.assertEqual(response.status_code, 403)
