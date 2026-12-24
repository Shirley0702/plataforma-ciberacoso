import os
import tempfile
from datetime import date, timedelta
from importlib import import_module
from io import StringIO
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from django.contrib import admin
from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.core.management import call_command
from django.core import mail
from django.db import connection
from django.test import override_settings
from django.urls import reverse
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APITestCase
from rest_framework_simplejwt.tokens import RefreshToken

from .models import EmailVerification, PasswordReset, UserProfile


User = get_user_model()


@override_settings(
    EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
)
class RoleAccessTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.demo = User.objects.create_user(
            username="demo",
            password="DemoSegura2026!",
            is_staff=False,
        )
        self.admin = User.objects.create_superuser(
            username="admin",
            email="admin@cibersegura.local",
            password="AdminSegura2026!",
        )

    def test_private_routes_require_authentication(self):
        protected_routes = (
            "/api/users/dashboard/",
            "/api/users/profile/",
            "/api/diagnostics/questions/",
            "/api/courses/units/",
            "/api/resources/",
        )
        for route in protected_routes:
            with self.subTest(route=route):
                response = self.client.get(route)
                self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    @override_settings(APP_VERSION="health-test")
    def test_health_endpoint_checks_database_without_authentication(self):
        self.client.force_authenticate(user=None)
        response = self.client.get("/api/health/", HTTP_X_REQUEST_ID="test-request")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            response.json(),
            {"status": "ok", "database": "ok", "version": "health-test"},
        )
        self.assertEqual(response["X-Request-ID"], "test-request")

    def test_demo_can_authenticate_in_educational_platform(self):
        response = self.client.post(
            reverse("token_obtain_pair"),
            {"identifier": "demo", "password": "DemoSegura2026!"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)

    def test_admin_cannot_authenticate_in_educational_platform(self):
        response = self.client.post(
            reverse("token_obtain_pair"),
            {"identifier": "admin", "password": "AdminSegura2026!"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_admin_cannot_refresh_an_old_educational_token(self):
        refresh = RefreshToken.for_user(self.admin)
        response = self.client.post(
            reverse("token_refresh"),
            {"refresh": str(refresh)},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_admin_cannot_use_educational_api(self):
        self.client.force_authenticate(self.admin)
        response = self.client.get("/api/diagnostics/questions/")
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_only_admin_can_open_administration(self):
        self.client.force_authenticate(user=None)
        self.assertTrue(self.client.login(username="admin", password="AdminSegura2026!"))
        self.assertEqual(self.client.get("/admin/").status_code, status.HTTP_200_OK)
        self.client.logout()
        self.assertTrue(self.client.login(username="demo", password="DemoSegura2026!"))
        self.assertEqual(self.client.get("/admin/").status_code, status.HTTP_302_FOUND)

    def test_admin_login_uses_its_own_screen_and_links_back_to_the_platform(self):
        response = self.client.get("/admin/login/?next=/admin/courses/")

        self.assertTemplateUsed(response, "cibersegura_admin/login.html")
        self.assertContains(response, "Volver al sitio")
        self.assertContains(response, f'href="{admin.site.site_url}"')
        self.assertContains(response, 'name="next" value="/admin/courses/"')
        self.assertNotContains(response, 'role="alert"')

    def test_admin_login_explains_wrong_credentials_and_keeps_the_username(self):
        for username, password in (
            ("admin", "clave-incorrecta"),
            ("demo", "DemoSegura2026!"),
        ):
            with self.subTest(username=username):
                response = self.client.post(
                    "/admin/login/", {"username": username, "password": password}
                )
                self.assertContains(response, 'role="alert"')
                self.assertContains(response, "Usuario o contraseña incorrectos")
                self.assertContains(response, f'value="{username}"')
                self.assertNotContains(response, password)

    def test_admin_login_opens_the_requested_page(self):
        response = self.client.post(
            "/admin/login/",
            {
                "username": "admin",
                "password": "AdminSegura2026!",
                "next": "/admin/courses/",
            },
        )
        self.assertRedirects(response, "/admin/courses/")

    def test_admin_login_warns_an_authenticated_participant(self):
        self.client.force_login(self.demo)
        response = self.client.get("/admin/login/")
        self.assertContains(response, "no tiene permiso para esta página")

    def test_registration_creates_a_non_administrative_participant(self):
        with patch(
            "apps.users.use_cases.email_verification.secrets.randbelow",
            return_value=42381,
        ):
            response = self.client.post(
                reverse("register"),
                {
                    "email": "participante@espe.edu.ec",
                    "password": "Clave-Nueva-9842!",
                    "confirm_password": "Clave-Nueva-9842!",
                    "full_name": "Participante Nueva",
                    "birth_date": "2000-01-01",
                    "accepted_terms": True,
                },
                format="json",
            )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        participant = User.objects.get(email="participante@espe.edu.ec")
        self.assertRegex(participant.username, r"^participante\.nueva\.[a-f0-9]{10}$")
        self.assertFalse(participant.is_active)
        self.assertFalse(participant.is_staff)
        self.assertFalse(participant.is_superuser)
        self.assertEqual(participant.profile.birth_date, date(2000, 1, 1))
        self.assertIn("042381", mail.outbox[0].body)

        login_before_verification = self.client.post(
            reverse("token_obtain_pair"),
            {
                "identifier": "participante@espe.edu.ec",
                "password": "Clave-Nueva-9842!",
            },
            format="json",
        )
        self.assertEqual(
            login_before_verification.status_code,
            status.HTTP_401_UNAUTHORIZED,
        )

        invalid_verification = self.client.post(
            reverse("verify_email"),
            {"email": "participante@espe.edu.ec", "code": "000000"},
            format="json",
        )
        self.assertEqual(invalid_verification.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(
            EmailVerification.objects.get(user=participant).attempts,
            1,
        )

        verification = self.client.post(
            reverse("verify_email"),
            {"email": "participante@espe.edu.ec", "code": "042381"},
            format="json",
        )
        self.assertEqual(verification.status_code, status.HTTP_200_OK)
        participant.refresh_from_db()
        self.assertTrue(participant.is_active)

        login = self.client.post(
            reverse("token_obtain_pair"),
            {
                "identifier": "participante@espe.edu.ec",
                "password": "Clave-Nueva-9842!",
            },
            format="json",
        )
        self.assertEqual(login.status_code, status.HTTP_200_OK)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {login.data['access']}")
        self.assertEqual(
            self.client.get("/api/diagnostics/questions/").status_code,
            status.HTTP_200_OK,
        )

    def test_registration_rejects_duplicate_email_ignoring_case(self):
        User.objects.create_user(
            username="existente",
            email="persona@espe.edu.ec",
            password="ExistenteSegura2026!",
        )
        response = self.client.post(
            reverse("register"),
            {
                "email": "PERSONA@ESPE.EDU.EC",
                "password": "OtraPersonaSegura2026!",
                "confirm_password": "OtraPersonaSegura2026!",
                "full_name": "Otra Persona",
                "birth_date": "2000-01-01",
                "accepted_terms": True,
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("email", response.data)

    def test_registration_requires_explicit_acceptance(self):
        response = self.client.post(
            reverse("register"),
            {
                "email": "sin-aceptar@espe.edu.ec",
                "password": "SinAceptarSegura2026!",
                "confirm_password": "SinAceptarSegura2026!",
                "full_name": "Sin Aceptar",
                "birth_date": "2000-01-01",
                "accepted_terms": False,
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("accepted_terms", response.data)

    def test_registration_rejects_non_university_email(self):
        response = self.client.post(
            reverse("register"),
            {
                "email": "persona@gmail.com",
                "password": "Clave-Personal-9842!",
                "confirm_password": "Clave-Personal-9842!",
                "full_name": "Correo Personal",
                "birth_date": "2000-01-01",
                "accepted_terms": True,
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("email", response.data)

    def test_registration_requires_every_field(self):
        valid_payload = {
            "email": "campos@espe.edu.ec",
            "password": "Campos-Seguros-9842!",
            "confirm_password": "Campos-Seguros-9842!",
            "full_name": "Campos Obligatorios",
            "birth_date": "2000-01-01",
            "accepted_terms": True,
        }
        for field in valid_payload:
            with self.subTest(field=field):
                cache.clear()
                response = self.client.post(
                    reverse("register"),
                    {key: value for key, value in valid_payload.items() if key != field},
                    format="json",
                )
                self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
                self.assertIn(field, response.data)

    def test_registration_rejects_incomplete_or_numeric_full_name(self):
        common_payload = {
            "password": "Nombre-Seguro-9842!",
            "confirm_password": "Nombre-Seguro-9842!",
            "birth_date": "2000-01-01",
            "accepted_terms": True,
        }
        incomplete = self.client.post(
            reverse("register"),
            {
                **common_payload,
                "email": "nombre-incompleto@espe.edu.ec",
                "full_name": "Shirley",
            },
            format="json",
        )
        numeric = self.client.post(
            reverse("register"),
            {
                **common_payload,
                "email": "nombre-numerico@espe.edu.ec",
                "full_name": "Shirley 2026",
            },
            format="json",
        )
        self.assertEqual(incomplete.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("full_name", incomplete.data)
        self.assertEqual(numeric.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("full_name", numeric.data)

    def test_registration_accepts_a_recognized_university_without_edu_suffix(self):
        response = self.client.post(
            reverse("register"),
            {
                "email": "estudiante@usm.cl",
                "password": "Universitaria-9842!",
                "confirm_password": "Universitaria-9842!",
                "full_name": "Estudiante Internacional",
                "birth_date": "2000-01-01",
                "accepted_terms": True,
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertFalse(User.objects.get(email="estudiante@usm.cl").is_active)

    def test_registration_fills_the_university_from_the_email_domain(self):
        response = self.client.post(
            reverse("register"),
            {
                "email": "ana@alumnos.espe.edu.ec",
                "password": "Universitaria-9842!",
                "confirm_password": "Universitaria-9842!",
                "full_name": "Ana Torres",
                "birth_date": "2000-01-01",
                "accepted_terms": True,
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(
            UserProfile.objects.get(user__email="ana@alumnos.espe.edu.ec").university,
            "Universidad de las Fuerzas Armadas ESPE",
        )

    def test_university_lookup_recognizes_only_university_domains(self):
        expected = {
            "ESPOCH.edu.ec": (True, "Escuela Superior Politécnica de Chimborazo"),
            "live.uleam.edu.ec": (True, "Universidad Laica Eloy Alfaro de Manabí"),
            "gmail.com": (False, ""),
            "edu.ec": (False, ""),
            "a..b": (False, ""),
            "": (False, ""),
        }
        for domain, (recognized, name) in expected.items():
            with self.subTest(domain=domain):
                response = self.client.get(reverse("university_lookup"), {"domain": domain})
                self.assertEqual(response.status_code, status.HTTP_200_OK)
                self.assertEqual(response.data, {"recognized": recognized, "name": name})

    def test_registration_generates_different_usernames_for_equal_names(self):
        payload = {
            "password": "Ruta-Segura-9842!",
            "confirm_password": "Ruta-Segura-9842!",
            "full_name": "Nombre Repetido",
            "birth_date": "2000-01-01",
            "accepted_terms": True,
        }
        first = self.client.post(
            reverse("register"),
            {**payload, "email": "nombre-uno@espe.edu.ec"},
            format="json",
        )
        second = self.client.post(
            reverse("register"),
            {**payload, "email": "nombre-dos@espe.edu.ec"},
            format="json",
        )
        self.assertEqual(first.status_code, status.HTTP_201_CREATED)
        self.assertEqual(second.status_code, status.HTTP_201_CREATED)
        usernames = set(
            User.objects.filter(email__startswith="nombre-").values_list(
                "username", flat=True
            )
        )
        self.assertEqual(len(usernames), 2)

    def test_registration_rejects_weak_or_mismatched_password(self):
        weak = self.client.post(
            reverse("register"),
            {
                "email": "debil@espe.edu.ec",
                "password": "abcdefghij",
                "confirm_password": "abcdefghij",
                "full_name": "Clave Débil",
                "birth_date": "2000-01-01",
                "accepted_terms": True,
            },
            format="json",
        )
        self.assertEqual(weak.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("password", weak.data)

        mismatch = self.client.post(
            reverse("register"),
            {
                "email": "distinta@espe.edu.ec",
                "password": "Clave-Correcta-9842!",
                "confirm_password": "Clave-Diferente-9842!",
                "full_name": "Clave Distinta",
                "birth_date": "2000-01-01",
                "accepted_terms": True,
            },
            format="json",
        )
        self.assertEqual(mismatch.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("confirm_password", mismatch.data)


class LoginThrottlingTests(APITestCase):
    def setUp(self):
        cache.clear()
        User.objects.create_user(username="demo", password="DemoSegura2026!")

    def _attempt_login(self, forwarded_for):
        return self.client.post(
            reverse("token_obtain_pair"),
            {"identifier": "demo", "password": "Clave-Incorrecta-1234!"},
            format="json",
            HTTP_X_FORWARDED_FOR=forwarded_for,
        )

    def test_login_is_rate_limited_per_client(self):
        for _ in range(10):
            response = self._attempt_login("203.0.113.7")
            self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        response = self._attempt_login("203.0.113.7")
        self.assertEqual(response.status_code, status.HTTP_429_TOO_MANY_REQUESTS)
        self.assertRegex(
            response.data["detail"], r"^Demasiados intentos\. Vuelve a probar en un minuto\.$"
        )

    def test_a_whole_class_can_register_from_the_same_network(self):
        for number in range(12):
            response = self.client.post(
                reverse("register"),
                {"email": f"persona{number}@example.com"},
                format="json",
                HTTP_X_FORWARDED_FOR="203.0.113.7",
            )
            self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_spoofed_forwarded_header_does_not_bypass_the_limit(self):
        # nginx añade la IP real al final; el valor enviado por el cliente queda delante.
        for attempt in range(10):
            self._attempt_login(f"198.51.100.{attempt}, 203.0.113.7")
        response = self._attempt_login("198.51.100.250, 203.0.113.7")
        self.assertEqual(response.status_code, status.HTTP_429_TOO_MANY_REQUESTS)


class AccountSynchronizationTests(APITestCase):
    def test_seed_preserves_registered_users_and_synchronizes_initial_roles(self):
        User.objects.create_user("participante-existente", password="Temporal2026!")
        environment = {
            "DEMO_USER_PASSWORD": "DemoSinPredecir2026!",
            "DEMO_ADMIN_PASSWORD": "AdminSinPredecir2026!",
        }
        with patch.dict(os.environ, environment):
            call_command("seed_initial_data", stdout=StringIO())

        self.assertEqual(
            set(User.objects.values_list("username", flat=True)),
            {"admin", "demo", "participante-existente"},
        )
        demo = User.objects.get(username="demo")
        admin = User.objects.get(username="admin")
        self.assertTrue(demo.is_active)
        self.assertFalse(demo.is_staff)
        self.assertFalse(demo.is_superuser)
        self.assertTrue(admin.is_active)
        self.assertTrue(admin.is_staff)
        self.assertTrue(admin.is_superuser)


class ParticipantAccountTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username="participante",
            email="participante@espe.edu.ec",
            password="Clave-Actual-9842!",
        )
        UserProfile.objects.create(user=self.user, full_name="Persona Participante")
        self.client.force_authenticate(self.user)

    def test_participant_can_update_profile_information(self):
        response = self.client.patch(
            reverse("profile"),
            {
                "full_name": "Shirley Otuna",
                "university": "Universidad de las Fuerzas Armadas ESPE",
                "birth_date": "2000-01-01",
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.user.profile.refresh_from_db()
        self.assertEqual(self.user.profile.full_name, "Shirley Otuna")
        self.assertEqual(self.user.profile.birth_date, date(2000, 1, 1))
        self.assertEqual(response.data["age"], date.today().year - 2000)
        self.assertEqual(response.data["email"], "participante@espe.edu.ec")

    def test_profile_keeps_the_university_of_the_email(self):
        response = self.client.patch(
            reverse("profile"), {"university": "Otra universidad"}, format="json"
        )
        self.assertEqual(response.data["university"], "Universidad de las Fuerzas Armadas ESPE")
        self.assertTrue(response.data["university_from_email"])
        self.user.profile.refresh_from_db()
        self.assertEqual(self.user.profile.university, "Universidad de las Fuerzas Armadas ESPE")

    def test_profile_university_is_editable_when_the_email_does_not_define_it(self):
        self.user.email = "participante@cibersegura.local"
        self.user.save()
        response = self.client.patch(
            reverse("profile"), {"university": "Universidad propia"}, format="json"
        )
        self.assertEqual(response.data["university"], "Universidad propia")
        self.assertFalse(response.data["university_from_email"])

    def test_profile_rejects_a_name_with_numbers(self):
        response = self.client.patch(
            reverse("profile"),
            {"full_name": "Shirley 2026"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("full_name", response.data)

    def test_profile_rejects_a_future_birth_date(self):
        response = self.client.patch(
            reverse("profile"),
            {"birth_date": (date.today() + timedelta(days=1)).isoformat()},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("birth_date", response.data)

    def test_profile_does_not_expose_or_store_identifying_extras(self):
        response = self.client.patch(
            reverse("profile"),
            {
                "full_name": "Persona Participante",
                "academic_program": "Psicología",
                "bio": "Algo sobre mí",
                "avatar_url": "/media/profiles/avatars/foto.png",
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        for field in ("academic_program", "bio", "avatar", "avatar_url"):
            self.assertNotIn(field, response.data)
            self.assertFalse(hasattr(self.user.profile, field))

    def test_migration_deletes_the_stored_photos_only(self):
        migration = import_module("apps.users.migrations.0009_remove_identifying_profile_data")
        with tempfile.TemporaryDirectory() as media_root, override_settings(MEDIA_ROOT=media_root):
            photo = Path(media_root, "profiles", "avatars", "foto.png")
            photo.parent.mkdir(parents=True)
            photo.write_bytes(b"foto")
            other = Path(media_root, "otro.txt")
            other.write_text("otro")
            with self.captureOnCommitCallbacks(execute=True):
                migration.delete_photos(None, SimpleNamespace(connection=connection))
            self.assertFalse(photo.exists())
            self.assertTrue(other.exists())

    def test_password_change_requires_the_current_password(self):
        response = self.client.post(
            reverse("password_change"),
            {
                "current_password": "Clave-Incorrecta-9842!",
                "new_password": "Clave-Nueva-5274!",
                "confirm_password": "Clave-Nueva-5274!",
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("current_password", response.data)

    def test_participant_can_change_password(self):
        response = self.client.post(
            reverse("password_change"),
            {
                "current_password": "Clave-Actual-9842!",
                "new_password": "Clave-Nueva-5274!",
                "confirm_password": "Clave-Nueva-5274!",
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.user.refresh_from_db()
        self.assertTrue(self.user.check_password("Clave-Nueva-5274!"))

    def test_password_change_closes_other_sessions(self):
        old_refresh = str(RefreshToken.for_user(self.user))
        response = self.client.post(
            reverse("password_change"),
            {
                "current_password": "Clave-Actual-9842!",
                "new_password": "Clave-Nueva-5274!",
                "confirm_password": "Clave-Nueva-5274!",
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("refresh", response.data)

        self.client.force_authenticate(user=None)
        old_session = self.client.post(
            reverse("token_refresh"), {"refresh": old_refresh}, format="json"
        )
        self.assertEqual(old_session.status_code, status.HTTP_401_UNAUTHORIZED)
        new_session = self.client.post(
            reverse("token_refresh"),
            {"refresh": response.data["refresh"]},
            format="json",
        )
        self.assertEqual(new_session.status_code, status.HTTP_200_OK)


class PasswordResetTests(APITestCase):
    EMAIL = "ana@espe.edu.ec"
    NEW_PASSWORD = "Otra-Clave-7315!"

    def setUp(self):
        cache.clear()
        self.user = User.objects.create_user(
            username="ana", email=self.EMAIL, password="Clave-Anterior-9842!"
        )

    def _request(self, email=EMAIL):
        with patch(
            "apps.users.use_cases.email_verification.secrets.randbelow", return_value=42381
        ):
            return self.client.post(
                reverse("password_reset_request"), {"email": email}, format="json"
            )

    def _reset(self, code="042381", **changes):
        return self.client.post(
            reverse("password_reset"),
            {
                "email": self.EMAIL,
                "code": code,
                "new_password": self.NEW_PASSWORD,
                "confirm_password": self.NEW_PASSWORD,
                **changes,
            },
            format="json",
        )

    def _login(self, password):
        return self.client.post(
            reverse("token_obtain_pair"),
            {"identifier": self.EMAIL, "password": password},
            format="json",
        )

    def test_code_changes_the_password_once_and_closes_other_sessions(self):
        session = self._login("Clave-Anterior-9842!").data
        self.assertEqual(self._request().status_code, status.HTTP_200_OK)
        self.assertIn("042381", mail.outbox[0].body)
        self.assertEqual(self._reset().status_code, status.HTTP_200_OK)

        self.assertEqual(self._login(self.NEW_PASSWORD).status_code, status.HTTP_200_OK)
        self.assertEqual(
            self._login("Clave-Anterior-9842!").status_code, status.HTTP_401_UNAUTHORIZED
        )
        old_session = self.client.post(
            reverse("token_refresh"), {"refresh": session["refresh"]}, format="json"
        )
        self.assertEqual(old_session.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertEqual(self._reset().status_code, status.HTTP_400_BAD_REQUEST)

    def test_request_does_not_reveal_which_accounts_exist(self):
        User.objects.create_user(
            username="jefa", email="jefa@espe.edu.ec", password="x", is_staff=True
        )
        User.objects.create_user(
            username="baja", email="baja@espe.edu.ec", password="x", is_active=False
        )
        known = self._request()
        sent = len(mail.outbox)
        for email in ("nadie@espe.edu.ec", "jefa@espe.edu.ec", "baja@espe.edu.ec"):
            response = self._request(email)
            self.assertEqual(response.status_code, known.status_code)
            self.assertEqual(response.data, known.data)
        self.assertEqual(len(mail.outbox), sent)
        unknown = self._reset(email="nadie@espe.edu.ec")
        self.assertEqual(unknown.data, self._reset(code="111111").data)

    def test_code_expires_and_blocks_after_too_many_attempts(self):
        self._request()
        for _ in range(5):
            self._reset(code="111111")
        self.assertEqual(self._reset().status_code, status.HTTP_400_BAD_REQUEST)

        PasswordReset.objects.update(sent_at=timezone.now() - timedelta(minutes=2))
        self._request()
        PasswordReset.objects.update(expires_at=timezone.now())
        self.assertEqual(self._reset().status_code, status.HTTP_400_BAD_REQUEST)
        self.assertTrue(
            User.objects.get(pk=self.user.pk).check_password("Clave-Anterior-9842!")
        )

    def test_a_second_request_within_a_minute_keeps_the_first_code(self):
        self._request()
        self._request()
        self.assertEqual(len(mail.outbox), 1)

    def test_weak_password_is_rejected_without_using_the_code(self):
        self._request()
        weak = self._reset(new_password="corta", confirm_password="corta")
        self.assertIn("new_password", weak.data)
        self.assertEqual(self._reset().status_code, status.HTTP_200_OK)

    def _leave_registration_unfinished(self):
        self.user.is_active = False
        self.user.save(update_fields=("is_active",))
        return EmailVerification.objects.create(
            user=self.user,
            code_digest="sin-usar",
            expires_at=timezone.now() - timedelta(hours=1),
        )

    def test_unverified_account_is_told_to_enter_its_code_only_with_the_password(self):
        self._leave_registration_unfinished()

        pending = self._login("Clave-Anterior-9842!")
        self.assertEqual(pending.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertEqual(pending.data["code"], "email_not_verified")
        self.assertNotIn("access", pending.data)

        wrong = self._login("Clave-Incorrecta-1!")
        self.assertEqual(wrong.data["detail"], "Correo o contraseña incorrectos.")

    def test_recovering_the_password_finishes_an_unverified_registration(self):
        self._leave_registration_unfinished()
        self._request()

        self.assertEqual(self._reset().status_code, status.HTTP_200_OK)
        self.assertEqual(self._login(self.NEW_PASSWORD).status_code, status.HTTP_200_OK)

    def test_an_account_closed_by_the_administration_stays_closed(self):
        verification = self._leave_registration_unfinished()
        verification.verified_at = timezone.now()
        verification.save(update_fields=("verified_at",))
        self._request()

        self.assertEqual(len(mail.outbox), 0)
        self.assertEqual(self._reset().status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(
            self._login("Clave-Anterior-9842!").data["detail"],
            "Correo o contraseña incorrectos.",
        )
