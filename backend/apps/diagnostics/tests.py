from collections import Counter

from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from apps.courses.models import CourseUnit
from initial_data.catalog.diagnostic_scenarios import DIAGNOSTIC_SCENARIOS

from .models import DiagnosticOption, DiagnosticQuestion, DiagnosticResult


class DiagnosticTests(APITestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            "demo", password="TestSegura2026!"
        )
        self.client.force_authenticate(self.user)
        self.units = [
            CourseUnit.objects.create(
                title="Relaciones de autoridad",
                slug="acoso-vertical",
                description="Autoridad",
                order=1,
            ),
            CourseUnit.objects.create(
                title="Relaciones entre pares",
                slug="acoso-horizontal",
                description="Pares",
                order=2,
            ),
            CourseUnit.objects.create(
                title="Seguridad digital",
                slug="acoso-tecnologico",
                description="Digital",
                order=3,
            ),
            CourseUnit.objects.create(
                title="Diversidad",
                slug="acoso-vulnerabilidad",
                description="Diversidad",
                order=4,
            ),
        ]
        self.preventive = CourseUnit.objects.create(
            title="Ruta preventiva",
            slug="fundamentos-preventivos",
            description="Prevención",
            order=5,
        )
        weights = (3, 2, 2, 1)
        self.questions = []
        self.weighted_options = []
        self.neutral_options = []
        for order, (unit, weight) in enumerate(zip(self.units, weights), start=1):
            question = DiagnosticQuestion.objects.create(
                text=f"Escenario {order}", primary_unit=unit, order=order
            )
            self.questions.append(question)
            self.weighted_options.append(
                DiagnosticOption.objects.create(
                    question=question,
                    label="Patrón observado",
                    destination_unit=unit,
                    weight=weight,
                    order=1,
                )
            )
            self.neutral_options.append(
                DiagnosticOption.objects.create(
                    question=question,
                    label="Dinámica respetuosa",
                    destination_unit=unit,
                    weight=0,
                    order=2,
                )
            )

    def submit(self, options):
        return self.client.post(
            "/api/diagnostics/submit/",
            {
                "answers": [
                    {"question_id": question.id, "option_id": option.id}
                    for question, option in zip(self.questions, options)
                ]
            },
            format="json",
        )

    def test_submit_builds_profile_with_at_most_two_courses(self):
        response = self.submit(self.weighted_options)

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["suggested_unit"]["id"], self.units[0].id)
        self.assertEqual(
            [unit["id"] for unit in response.data["recommended_units"]],
            [self.units[0].id, self.units[1].id],
        )
        self.assertEqual(response.data["route_type"], "prioritized")
        self.assertEqual(len(response.data["dimension_profile"]), 4)
        priorities = {
            dimension["unit_id"]: dimension["priority"]
            for dimension in response.data["dimension_profile"]
        }
        self.assertEqual(priorities[self.units[0].id], 1)
        self.assertEqual(priorities[self.units[1].id], 2)
        self.assertIsNone(priorities[self.units[2].id])
        result = DiagnosticResult.objects.latest("id")
        self.assertEqual(result.scoring_version, "multidimensional-profile-v3")
        self.assertEqual(
            result.profile["recommended_unit_ids"],
            [self.units[0].id, self.units[1].id],
        )

    def assigned_units(self, weights_by_unit):
        """Envía una evaluación con esas respuestas por curso y devuelve la ruta."""
        DiagnosticQuestion.objects.all().delete()
        self.questions = []
        options = []
        for unit, weights in zip(self.units, weights_by_unit):
            for weight in weights:
                question = DiagnosticQuestion.objects.create(
                    text="Escenario", primary_unit=unit, order=len(self.questions)
                )
                self.questions.append(question)
                options.append(
                    DiagnosticOption.objects.create(
                        question=question, label="Respuesta", weight=weight
                    )
                )
        response = self.submit(options)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        return [unit["id"] for unit in response.data["recommended_units"]]

    def test_ties_are_resolved_by_the_most_severe_answers(self):
        assigned = self.assigned_units([(1, 1, 1, 1), (2, 2, 0, 0), (3, 1, 0, 0), (2, 1, 1, 0)])

        self.assertEqual(assigned, [self.units[2].id, self.units[1].id])

    def test_score_goes_before_severity(self):
        assigned = self.assigned_units([(2, 2, 2, 2), (3, 0, 0, 0), (3, 1, 0, 0), (0, 0, 0, 0)])

        self.assertEqual(assigned, [self.units[0].id, self.units[2].id])

    def test_identical_answers_follow_the_catalog_order(self):
        assigned = self.assigned_units([(3, 3, 3, 3)] * 4)

        self.assertEqual(assigned, [self.units[0].id, self.units[1].id])

    def test_a_single_topic_with_signals_gives_a_single_course(self):
        assigned = self.assigned_units([(0, 0), (0, 0), (0, 0), (1, 0)])

        self.assertEqual(assigned, [self.units[3].id])

    def test_routes_assigned_before_the_limit_keep_every_course(self):
        self.submit(self.weighted_options)
        result = DiagnosticResult.objects.latest("id")
        result.profile["recommended_unit_ids"] = [unit.id for unit in self.units]
        result.save(update_fields=("profile",))

        response = self.client.get("/api/courses/units/")

        self.assertEqual(
            [unit["id"] for unit in response.data], [unit.id for unit in self.units]
        )

    def test_submit_uses_general_preventive_route_for_neutral_answers(self):
        response = self.submit(self.neutral_options)

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["suggested_unit"]["id"], self.preventive.id)
        self.assertEqual(response.data["maximum_score"], 0)
        self.assertEqual(response.data["route_type"], "preventive_general")
        self.assertEqual(
            [unit["id"] for unit in response.data["recommended_units"]],
            [self.preventive.id],
        )

    def test_submit_requires_every_active_scenario(self):
        response = self.client.post(
            "/api/diagnostics/submit/",
            {
                "answers": [
                    {
                        "question_id": self.questions[0].id,
                        "option_id": self.weighted_options[0].id,
                    }
                ]
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_dashboard_identifies_each_dimension_course_by_slug(self):
        self.submit(self.weighted_options)

        response = self.client.get("/api/users/dashboard/")

        self.assertEqual(
            {
                dimension["unit_id"]: dimension["slug"]
                for dimension in response.data["diagnostic"]["dimension_profile"]
            },
            {unit.id: unit.slug for unit in self.units[:4]},
        )

    def test_profile_says_whether_the_evaluation_is_done(self):
        self.assertFalse(self.client.get("/api/users/me/").data["has_diagnostic"])

        self.submit(self.weighted_options)

        self.assertTrue(self.client.get("/api/users/me/").data["has_diagnostic"])

    def test_question_api_does_not_reveal_dimensions_or_weights(self):
        response = self.client.get("/api/diagnostics/questions/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertNotIn("primary_unit", response.data[0])
        self.assertNotIn("weight", response.data[0]["options"][0])
        self.assertNotIn("destination_unit", response.data[0]["options"][0])


class DiagnosticCatalogTests(APITestCase):
    def test_catalog_balances_dimensions_and_ordinal_values(self):
        scenarios_per_dimension = Counter(
            scenario["unit_slug"] for scenario in DIAGNOSTIC_SCENARIOS
        )

        self.assertEqual(len(DIAGNOSTIC_SCENARIOS), 16)
        self.assertEqual(set(scenarios_per_dimension.values()), {4})
        for scenario in DIAGNOSTIC_SCENARIOS:
            self.assertEqual(len(scenario["options"]), 4)
            self.assertEqual(
                {weight for _, weight in scenario["options"]},
                {0, 1, 2, 3},
            )

    def test_catalog_does_not_repeat_the_same_weight_order(self):
        weight_orders = {
            tuple(weight for _, weight in scenario["options"])
            for scenario in DIAGNOSTIC_SCENARIOS
        }

        self.assertGreater(len(weight_orders), 4)
