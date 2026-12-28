import json
import os

from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import check_password
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from apps.administration.models import SeedRecord
from apps.courses.models import (
    Certificate,
    CourseUnit,
    Lesson,
    ModuleQuizAttempt,
    ModuleQuizOption,
    ModuleQuizQuestion,
)
from apps.diagnostics.models import DiagnosticOption, DiagnosticQuestion
from apps.resources.models import OrientationResource
from apps.users.models import UserProfile
from initial_data.catalog.course_units import COURSE_UNITS
from initial_data.catalog.diagnostic_scenarios import DIAGNOSTIC_SCENARIOS


User = get_user_model()


# Claves de interaction_config que definen qué se responde y cuál es la respuesta
# correcta. Los textos (títulos, enunciados, explicaciones) quedan fuera.
ANSWER_KEYS = frozenset(
    {
        "id",
        "recommended",
        "category",
        "cards",
        "options",
        "follow_up_options",
        "items",
        "categories",
        "application_slots",
        "video_url",
    }
)


def _answer_key(value):
    if isinstance(value, dict):
        return {key: _answer_key(item) for key, item in value.items() if key in ANSWER_KEYS}
    if isinstance(value, (list, tuple)):
        return [_answer_key(item) for item in value]
    return value


def _correct_answers(question):
    """Qué respuesta es la correcta, sin los textos."""
    return [(option["order"], option["is_correct"]) for option in question["options"]]


def _as_json(value):
    """Iguala el valor a como lo devuelve la base de datos para poder compararlo."""
    return json.loads(json.dumps(value))


def _reader(fields):
    return lambda current: {field: getattr(current, field) for field in fields}


_read_unit = _reader(
    ("slug", "title", "description", "duration_minutes", "order", "active")
)
_read_lesson = _reader(
    (
        "title",
        "summary",
        "content",
        "interaction_type",
        "duration_minutes",
        "interaction_prompt",
        "interaction_config",
        "order",
    )
)


def _question_reader(fields, option_fields):
    def read(question):
        return {
            **{field: getattr(question, field) for field in fields},
            "options": list(
                question.options.order_by("order", "id").values(*option_fields)
            ),
        }

    return read


_read_quiz_question = _question_reader(
    ("text", "order", "active"), ("order", "label", "is_correct")
)
_read_diagnostic_question = _question_reader(
    ("text", "dimension", "primary_unit_id", "order", "active"),
    ("order", "label", "destination_unit_id", "weight"),
)


def _writer(model, fields, **parents):
    def write(current):
        current = current or model(**parents)
        for field, value in fields.items():
            setattr(current, field, value)
        current.save()
        return current

    return write


def _question_writer(model, option_model, fields, options, **parents):
    """Guarda la pregunta y conserva el identificador de sus respuestas por orden."""

    def write(current):
        question = _writer(model, fields, **parents)(current)
        kept_option_ids = []
        for option in options:
            saved, _ = option_model.objects.update_or_create(
                question=question,
                order=option["order"],
                defaults={key: value for key, value in option.items() if key != "order"},
            )
            kept_option_ids.append(saved.id)
        question.options.exclude(id__in=kept_option_ids).delete()
        return question

    return write


def _deactivate(current):
    current.active = False
    current.save(update_fields=["active"])


class SeedInitialDataCommand(BaseCommand):
    help = (
        "Crea usuarios y contenidos iniciales. Actualiza los que siguen como los dejó "
        "el catálogo y respeta los que se editaron en el panel de administración."
    )

    @transaction.atomic
    def handle(self, *args, **options):
        self.records = {record.key: record for record in SeedRecord.objects.all()}
        # Sin registros no se puede distinguir una edición de una versión anterior del
        # catálogo, así que la primera carga deja los contenidos como en el catálogo.
        self.first_load = not any(
            key.startswith("curso/") for key in self.records
        )
        self.seen_keys = set()
        self._synchronize_access_accounts()
        self._seed_course()
        self._seed_questions()
        self._seed_resources()
        self.stdout.write(self.style.SUCCESS("Contenidos iniciales listos."))

    # --- Registro de lo cargado ---

    def _save_record(self, key, object_id, state):
        self.records[key], _ = SeedRecord.objects.update_or_create(
            key=key, defaults={"object_id": object_id, "state": state}
        )

    def _synchronize(self, key, queryset, lookup, read_state, state, write):
        """Aplica el catálogo a un contenido, salvo que se haya editado en el panel.

        Devuelve el objeto (None si se eliminó en el panel) y el estado que tenía,
        o None si no cambió nada.
        """
        self.seen_keys.add(key)
        record = self.records.get(key)
        if record is None:
            # Después de la primera carga, un contenido sin registro es del panel.
            current = queryset.filter(**lookup).first() if self.first_load else None
        else:
            current = queryset.filter(pk=record.object_id).first()
            if current is None:
                return None, None
        previous = _as_json(read_state(current)) if current else None
        if record is not None and previous != record.state:
            return current, None
        state = _as_json(state)
        if previous != state:
            current = write(current)
        if record is None or record.state != state:
            self._save_record(key, current.pk, state)
        return current, (previous if previous != state else None)

    def _retire_missing(self, prefix, queryset, read_state, retire):
        """Retira lo que salió del catálogo si nadie lo editó en el panel."""
        retired = []
        for key, record in list(self.records.items()):
            if not key.startswith(prefix) or key in self.seen_keys:
                continue
            current = queryset.filter(pk=record.object_id).first()
            if current is not None and _as_json(read_state(current)) == record.state:
                retire(current)
                retired.append(current)
            record.delete()
            del self.records[key]
        return retired

    # --- Cuentas ---

    def _synchronize_access_accounts(self):
        demo_password = os.getenv("DEMO_USER_PASSWORD")
        admin_password = os.getenv("DEMO_ADMIN_PASSWORD")
        if not demo_password or not admin_password:
            raise CommandError(
                "DEMO_USER_PASSWORD y DEMO_ADMIN_PASSWORD son obligatorias."
            )
        demo = self._synchronize_account("demo", demo_password, is_admin=False)
        if demo is not None:
            UserProfile.objects.update_or_create(
                user=demo, defaults={"full_name": "Usuario de demostración"}
            )
        self._synchronize_account("admin", admin_password, is_admin=True)

    def _synchronize_account(self, username, password, is_admin):
        """Restablece la cuenta solo la primera vez o si cambió su clave en el .env."""
        key = f"cuenta/{username}"
        record = self.records.get(key)
        if record is not None and check_password(password, record.state["password"]):
            return None
        account, _ = User.objects.get_or_create(username=username)
        account.email = f"{username}@cibersegura.local"
        account.is_staff = is_admin
        account.is_superuser = is_admin
        account.is_active = True
        account.set_password(password)
        account.save()
        account.groups.clear()
        account.user_permissions.clear()
        self._save_record(key, account.pk, {"password": account.password})
        return account

    # --- Cursos ---

    def _seed_course(self):
        self.units = {}
        for unit_order, unit_data in enumerate(COURSE_UNITS, start=1):
            unit_state = {
                "slug": unit_data["slug"],
                "title": unit_data["title"],
                "description": unit_data["description"],
                "duration_minutes": unit_data["duration"],
                "order": unit_order,
                "active": True,
            }
            unit, _ = self._synchronize(
                f"curso/{unit_data['slug']}",
                CourseUnit.objects.all(),
                {"order": unit_order},
                _reader(unit_state),
                unit_state,
                _writer(CourseUnit, unit_state),
            )
            self.units[unit_data["slug"]] = unit
            if unit is None:
                continue
            if self._seed_lessons(unit, unit_data):
                self._invalidate_course_results(unit)

        if self.first_load:
            CourseUnit.objects.exclude(
                id__in=[unit.id for unit in self.units.values() if unit]
            ).update(active=False)
        self._retire_missing(
            "curso/", CourseUnit.objects.all(), _read_unit, _deactivate
        )
        self._seed_quizzes()

    def _seed_lessons(self, unit, unit_data):
        """Carga las actividades e indica si cambió algo de lo que se responde."""
        prefix = f"actividad/{unit_data['slug']}/"
        kept_lesson_ids = []
        answers_changed = False
        for lesson_order, item in enumerate(unit_data["learning_items"], start=1):
            lesson_state = {
                "title": item["title"],
                "summary": item["summary"],
                "content": item["content"],
                "interaction_type": item["interaction_type"],
                "duration_minutes": item["duration"],
                "interaction_prompt": item["interaction_prompt"],
                "interaction_config": item["interaction_config"],
                "order": lesson_order,
            }
            lesson, previous = self._synchronize(
                f"{prefix}{lesson_order}",
                unit.lessons.all(),
                {"order": lesson_order},
                _reader(lesson_state),
                lesson_state,
                _writer(Lesson, lesson_state, unit=unit),
            )
            if lesson is None:
                continue
            kept_lesson_ids.append(lesson.id)
            # Solo se invalida el progreso si cambia lo que se responde (tipo,
            # piezas o respuestas correctas). Corregir la redacción no lo borra.
            if previous is not None and (
                previous["interaction_type"] != item["interaction_type"]
                or _answer_key(previous["interaction_config"])
                != _answer_key(_as_json(item["interaction_config"]))
            ):
                lesson.progress.all().delete()
                answers_changed = True
        if self.first_load:
            unit.lessons.exclude(id__in=kept_lesson_ids).delete()
        self._retire_missing(
            prefix, unit.lessons.all(), _read_lesson, lambda lesson: lesson.delete()
        )
        return answers_changed

    @staticmethod
    def _invalidate_course_results(unit):
        ModuleQuizAttempt.objects.filter(unit=unit).delete()
        Certificate.objects.filter(unit=unit).delete()

    def _seed_quizzes(self):
        for unit_data in COURSE_UNITS:
            unit = self.units[unit_data["slug"]]
            if unit is None:
                continue
            prefix = f"cuestionario/{unit_data['slug']}/"
            had_questions = unit.quiz_questions.exists()
            kept_question_ids = []
            quiz_changed = False
            for question_order, item in enumerate(unit_data["quiz"], start=1):
                key = f"{prefix}{question_order}"
                is_new = key not in self.records
                options = [
                    {
                        "order": option_order,
                        "label": label,
                        "is_correct": option_order - 1 == item["correct_index"],
                    }
                    for option_order, label in enumerate(item["options"], start=1)
                ]
                fields = {"text": item["text"], "order": question_order, "active": True}
                question, previous = self._synchronize(
                    key,
                    unit.quiz_questions.all(),
                    {"order": question_order},
                    _read_quiz_question,
                    {**fields, "options": options},
                    _question_writer(
                        ModuleQuizQuestion, ModuleQuizOption, fields, options, unit=unit
                    ),
                )
                if question is not None:
                    kept_question_ids.append(question.id)
                    # Solo se completa si está vacío: lo elegido en el panel se respeta.
                    if question.module_number is None:
                        question.module_number = item["module"]
                        question.save(update_fields=["module_number"])
                created = is_new and previous is None and not self.first_load
                # Corregir la redacción conserva los intentos y certificados; solo se
                # invalidan si cambia la respuesta correcta o el número de preguntas.
                answer_changed = previous is not None and (
                    not previous["active"]
                    or _correct_answers(previous) != _correct_answers({"options": options})
                )
                quiz_changed = quiz_changed or answer_changed or created
            if self.first_load:
                extra = unit.quiz_questions.filter(active=True).exclude(
                    id__in=kept_question_ids
                )
                quiz_changed = bool(extra.update(active=False)) or quiz_changed
            if self._retire_missing(
                prefix, unit.quiz_questions.all(), _read_quiz_question, _deactivate
            ):
                quiz_changed = True
            if quiz_changed and had_questions:
                self._invalidate_course_results(unit)

    # --- Evaluación inicial ---

    def _seed_questions(self):
        kept_question_ids = []
        for order, scenario in enumerate(DIAGNOSTIC_SCENARIOS, start=1):
            unit = self.units[scenario["unit_slug"]]
            unit_id = unit.id if unit else None
            options = [
                {
                    "order": option_order,
                    "label": label,
                    "destination_unit_id": unit_id,
                    "weight": weight,
                }
                for option_order, (label, weight) in enumerate(
                    scenario["options"], start=1
                )
            ]
            fields = {
                "text": scenario["text"],
                "dimension": scenario["dimension"],
                "primary_unit_id": unit_id,
                "order": order,
                "active": True,
            }
            question, _ = self._synchronize(
                f"escenario/{order}",
                DiagnosticQuestion.objects.all(),
                {"order": order, "dimension": scenario["dimension"]},
                _read_diagnostic_question,
                {**fields, "options": options},
                _question_writer(DiagnosticQuestion, DiagnosticOption, fields, options),
            )
            if question is not None:
                kept_question_ids.append(question.id)
        if self.first_load:
            DiagnosticQuestion.objects.exclude(id__in=kept_question_ids).update(
                active=False
            )
        self._retire_previous_questions()
        self._retire_missing(
            "escenario/",
            DiagnosticQuestion.objects.all(),
            _read_diagnostic_question,
            _deactivate,
        )

    def _retire_previous_questions(self):
        """Retira las preguntas del instrumento anterior, que medía otras dimensiones.

        Se desactivan sin borrarse: las evaluaciones ya respondidas conservan sus
        preguntas y respuestas originales.
        """
        previous = [key for key in self.records if key.startswith("evaluacion/")]
        DiagnosticQuestion.objects.filter(
            pk__in=[self.records[key].object_id for key in previous]
        ).update(active=False)
        for key in previous:
            self.records.pop(key).delete()

    # --- Recursos de apoyo ---

    def _seed_resources(self):
        resources = [
            {
                "name": "ECU 911",
                "description": "Emergencias, las 24 horas.",
                "url": "https://www.ecu911.gob.ec/servicio-integrado-de-seguridad-ecu-911/",
                "phone": "9-1-1",
                "emergency": True,
            },
            {
                "name": "Ministerio de Salud - Apoyo psicológico",
                "description": "Atención en salud mental. Al contestar, marca la opción 6.",
                "url": "https://www.salud.gob.ec/a-traves-de-la-linea-171-msp-ofrece-atencion-en-salud-mental/",
                "phone": "171",
                "emergency": False,
            },
            {
                "name": "Fiscalía General del Estado",
                "description": "Denuncias por violencia de género, en línea o presenciales.",
                "url": "https://www.fiscalia.gob.ec/denuncia-en-linea-de-violencia-basada-en-genero/",
                "phone": "1800-DELITO (335486)",
                "emergency": False,
            },
            {
                "name": "Ministerio de Educación - Protocolos de violencia",
                "description": "Qué debe hacer un centro educativo ante la violencia, también en línea.",
                "url": "https://educacion.gob.ec/wp-content/uploads/downloads/2022/10/Protocolos-situaciones-de-violencia.pdf",
                "phone": "",
                "emergency": False,
            },
        ]
        for order, item in enumerate(resources, start=1):
            state = {**item, "order": order, "active": True, "country": "Ecuador"}
            self._synchronize(
                f"recurso/{item['name']}",
                OrientationResource.objects.all(),
                {"name": item["name"]},
                _reader(state),
                state,
                _writer(OrientationResource, state),
            )
