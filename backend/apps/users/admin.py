from django.contrib import admin, messages
from django.contrib.admin.models import CHANGE, LogEntry
from django.contrib.admin.views.main import ChangeList
from django.contrib.auth.admin import UserAdmin
from django.contrib.auth.forms import UserCreationForm
from django.core.exceptions import PermissionDenied
from django.db.models import Q
from django.http import HttpResponseRedirect
from django.shortcuts import get_object_or_404
from django.template.loader import render_to_string
from django.template.response import TemplateResponse
from django.urls import path, reverse
from django.utils import timezone
from django.utils.formats import date_format
from django.utils.html import format_html
from django.views.decorators.http import require_POST

from apps.administration.dashboard import unverified_accounts
from apps.administration.options import PanelModelAdmin
from apps.courses.models import Certificate, CourseProgress

from .models import Administrator, EmailVerification, Participant, UserProfile
from .participant_summary import summarize_participants


# Resultados que solo se consultan: no deben impedir que se elimine una cuenta completa.
CONSULT_ONLY_RESULTS = frozenset(
    {
        "actividad realizada",
        "intento de cuestionario",
        "certificado",
        "evaluación realizada",
        "respuesta de evaluación",
        "resultado de evaluación",
    }
)


class ParticipantStatusFilter(admin.SimpleListFilter):
    title = "estado"
    parameter_name = "estado"
    template = "cibersegura_admin/filter_chips.html"

    CONDITIONS = {
        "sin-verificar": ("Sin verificar", lambda: unverified_accounts()),
        "con-certificado": (
            "Con certificado",
            lambda: Q(pk__in=Certificate.objects.values("user_id")),
        ),
        "sin-empezar": (
            "Sin empezar",
            lambda: ~Q(pk__in=CourseProgress.objects.filter(completed=True).values("user_id")),
        ),
        "desactivadas": (
            "Desactivadas",
            lambda: Q(is_active=False, email_verification__verified_at__isnull=False),
        ),
    }

    def lookups(self, request, model_admin):
        self.total = Participant.objects.count()
        self.counts = {
            value: Participant.objects.filter(condition()).count()
            for value, (_, condition) in self.CONDITIONS.items()
        }
        return [
            (value, label)
            for value, (label, _) in self.CONDITIONS.items()
            if self.counts[value] or request.GET.get(self.parameter_name) == value
        ]

    def choices(self, changelist):
        for choice, value in zip(
            super().choices(changelist), [None, *(value for value, _ in self.lookup_choices)]
        ):
            yield {**choice, "count": self.total if value is None else self.counts[value]}

    def queryset(self, request, queryset):
        if self.value() not in self.CONDITIONS:
            return queryset
        return queryset.filter(self.CONDITIONS[self.value()][1]())


class ParticipantChangeList(ChangeList):
    def get_results(self, request):
        super().get_results(request)
        self.result_list = list(self.result_list)
        summaries = summarize_participants(self.result_list)
        for user in self.result_list:
            user.summary = summaries[user.pk]


class UserProfileInline(admin.StackedInline):
    model = UserProfile
    can_delete = False
    verbose_name = "datos personales"
    fields = (
        "full_name",
        ("university", "academic_program"),
        "birth_date",
        "bio",
        "avatar",
    )


@admin.register(Participant)
class ParticipantAdmin(PanelModelAdmin, UserAdmin):
    change_list_template = "cibersegura_admin/participant_list.html"
    list_display = ("person", "account", "progress", "last_access")
    list_display_links = ("person",)
    list_filter = (ParticipantStatusFilter,)
    search_fields = ("username", "email", "profile__full_name", "profile__university")
    ordering = ("-date_joined", "-id")
    fieldsets = (("Cuenta", {"fields": ("email", "password", "is_active")}),)
    # Toda cuenta entra con contraseña: sin la opción de Django para accesos externos.
    add_form = UserCreationForm
    add_fieldsets = (
        (None, {"fields": ("username", "email", "password1", "password2")}),
    )
    inlines = (UserProfileInline,)

    def get_changelist(self, request, **kwargs):
        return ParticipantChangeList

    def get_inlines(self, request, obj):
        return self.inlines if obj else ()

    def get_urls(self):
        return [
            path(
                "<int:user_id>/resumen/",
                self.admin_site.admin_view(self.summary_view),
                name="users_participant_summary",
            ),
            path(
                "<int:user_id>/estado/",
                self.admin_site.admin_view(require_POST(self.toggle_view)),
                name="users_participant_toggle",
            ),
            *super().get_urls(),
        ]

    def get_deleted_objects(self, objs, request):
        deleted, counts, permissions_needed, protected = super().get_deleted_objects(
            objs, request
        )
        return deleted, counts, permissions_needed - CONSULT_ONLY_RESULTS, protected

    @admin.display(description="persona", ordering="profile__full_name")
    def person(self, user):
        return format_html(
            '<strong data-participant="{}">{}</strong><small>{}</small>',
            reverse("admin:users_participant_summary", args=[user.pk]),
            user.summary["name"],
            user.email or user.username,
        )

    @admin.display(description="cuenta", ordering="is_active")
    def account(self, user):
        return render_to_string(
            "cibersegura_admin/account_tag.html", {"status": user.summary["status"]}
        )

    @admin.display(description="cursos y avance")
    def progress(self, user):
        return render_to_string(
            "cibersegura_admin/progress_cell.html", {"summary": user.summary}
        )

    @admin.display(description="último ingreso", ordering="last_login")
    def last_access(self, user):
        if user.last_login is None:
            return "Nunca"
        return date_format(timezone.localtime(user.last_login), "j M Y")

    def changelist_view(self, request, extra_context=None):
        response = super().changelist_view(request, extra_context)
        changelist = getattr(response, "context_data", {}).get("cl")
        if changelist is not None and changelist.result_list:
            user = changelist.result_list[0]
            response.context_data.update(self._summary_context(request, user, user.summary))
        return response

    def _summary_context(self, request, user, summary):
        return {
            "participant": user,
            "summary": summary,
            "can_change_participant": self.has_change_permission(request, user),
        }

    def summary_view(self, request, user_id):
        user = get_object_or_404(Participant, pk=user_id)
        if not self.has_view_or_change_permission(request, user):
            raise PermissionDenied
        summary = summarize_participants([user])[user.pk]
        return TemplateResponse(
            request,
            "cibersegura_admin/participant_summary.html",
            self._summary_context(request, user, summary),
        )

    def toggle_view(self, request, user_id):
        user = get_object_or_404(Participant, pk=user_id)
        if not self.has_change_permission(request, user):
            raise PermissionDenied
        activate = request.POST.get("activar") == "1"
        user.is_active = activate
        user.save(update_fields=["is_active"])
        self._keep_status(user)
        message = "Cuenta activada" if activate else "Cuenta desactivada"
        LogEntry.objects.log_actions(
            user_id=request.user.pk,
            queryset=[user],
            action_flag=CHANGE,
            change_message=message,
            single_object=True,
        )
        messages.success(request, f"{message}: {user.email or user.username}.")
        return HttpResponseRedirect(reverse("admin:users_participant_changelist"))

    def save_model(self, request, obj, form, change):
        super().save_model(request, obj, form, change)
        if change and "is_active" in form.changed_data:
            self._keep_status(obj)

    @staticmethod
    def _keep_status(user):
        """La decisión del panel cierra la verificación pendiente por correo.

        Así una cuenta desactivada no puede reabrirse pidiendo otro código.
        """
        now = timezone.now()
        verification, created = EmailVerification.objects.get_or_create(
            user=user,
            defaults={"code_digest": "!", "expires_at": now, "verified_at": now},
        )
        if not created and verification.verified_at is None:
            verification.verified_at = now
            verification.save(update_fields=["verified_at"])


@admin.register(Administrator)
class AdministratorAdmin(PanelModelAdmin, UserAdmin):
    list_display = ("username", "email", "is_active", "is_superuser", "last_login")
    list_filter = ()
    search_fields = ("username", "email")
    fieldsets = (
        ("Cuenta", {"fields": ("username", "email", "password", "is_active")}),
        (
            "Permisos",
            {
                "fields": ("is_staff", "is_superuser"),
                "description": "Con acceso total puede ver y cambiar todas las secciones.",
            },
        ),
        (
            "Permisos por sección",
            {"classes": ("collapse",), "fields": ("groups", "user_permissions")},
        ),
    )
    # Toda cuenta entra con contraseña: sin la opción de Django para accesos externos.
    add_form = UserCreationForm
    add_fieldsets = (
        (
            None,
            {
                "fields": (
                    "username",
                    "email",
                    "password1",
                    "password2",
                    "is_superuser",
                )
            },
        ),
    )

    def formfield_for_dbfield(self, db_field, request, **kwargs):
        field = super().formfield_for_dbfield(db_field, request, **kwargs)
        if field is not None and db_field.name == "is_staff":
            field.label = "Puede entrar al panel"
            field.help_text = ""
        if field is not None and db_field.name == "is_superuser":
            field.label = "Acceso total"
            field.help_text = ""
        return field

    def save_model(self, request, obj, form, change):
        if not change:
            obj.is_staff = True
        super().save_model(request, obj, form, change)


@admin.register(UserProfile)
class UserProfileAdmin(PanelModelAdmin):
    list_display = ("user", "full_name", "university", "academic_program", "birth_date", "created_at")
    search_fields = (
        "user__username",
        "full_name",
        "user__email",
        "university",
        "academic_program",
    )


@admin.register(EmailVerification)
class EmailVerificationAdmin(PanelModelAdmin):
    list_display = ("user", "sent_at", "expires_at", "attempts", "verified_at")
    search_fields = ("user__username", "user__email")
    readonly_fields = (
        "user",
        "code_digest",
        "sent_at",
        "expires_at",
        "attempts",
        "verified_at",
    )

    def has_add_permission(self, request):
        return False
