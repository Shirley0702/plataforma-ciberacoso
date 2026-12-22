from django.conf import settings
from django.contrib.auth.models import User, UserManager
from django.db import models
from django.utils import timezone


class UserProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="profile",
        verbose_name="cuenta",
    )
    full_name = models.CharField(max_length=120, blank=True, verbose_name="nombre completo")
    birth_date = models.DateField(null=True, blank=True, verbose_name="fecha de nacimiento")
    university = models.CharField(max_length=150, blank=True, verbose_name="universidad")
    academic_program = models.CharField(max_length=150, blank=True, verbose_name="carrera")
    bio = models.CharField(max_length=300, blank=True, verbose_name="presentación")
    avatar = models.ImageField(upload_to="profiles/avatars/", blank=True, verbose_name="foto")
    accepted_terms_at = models.DateTimeField(
        null=True, blank=True,
        verbose_name="términos aceptados",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="registro")

    class Meta:
        verbose_name = "perfil"
        verbose_name_plural = "perfiles"

    def __str__(self):
        return self.full_name or self.user.username

    @property
    def age(self):
        if self.birth_date is None:
            return None
        today = timezone.localdate()
        return today.year - self.birth_date.year - (
            (today.month, today.day) < (self.birth_date.month, self.birth_date.day)
        )


class EmailVerification(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="email_verification",
        verbose_name="cuenta",
    )
    code_digest = models.CharField(max_length=128, verbose_name="código cifrado")
    expires_at = models.DateTimeField(verbose_name="vence")
    attempts = models.PositiveSmallIntegerField(default=0, verbose_name="intentos")
    sent_at = models.DateTimeField(auto_now=True, verbose_name="enviado")
    verified_at = models.DateTimeField(null=True, blank=True, verbose_name="verificado")

    class Meta:
        verbose_name = "verificación de correo"
        verbose_name_plural = "verificaciones de correo"

    def __str__(self):
        return f"Verificación de {self.user.email}"


class PasswordReset(models.Model):
    """Código de un solo uso para elegir una contraseña nueva."""

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="password_reset",
        verbose_name="cuenta",
    )
    code_digest = models.CharField(max_length=128, verbose_name="código cifrado")
    expires_at = models.DateTimeField(verbose_name="vence")
    attempts = models.PositiveSmallIntegerField(default=0, verbose_name="intentos")
    sent_at = models.DateTimeField(verbose_name="enviado")
    used_at = models.DateTimeField(null=True, blank=True, verbose_name="usado")

    class Meta:
        verbose_name = "recuperación de contraseña"
        verbose_name_plural = "recuperaciones de contraseña"

    def __str__(self):
        return f"Recuperación de {self.user.email}"


class ParticipantManager(UserManager):
    def get_queryset(self):
        return super().get_queryset().filter(is_staff=False)


class Participant(User):
    """Cuentas que aprenden en la plataforma, para gestionarlas aparte en el panel."""

    objects = ParticipantManager()

    class Meta:
        proxy = True
        verbose_name = "participante"
        verbose_name_plural = "participantes"

    def __str__(self):
        profile = getattr(self, "profile", None)
        return (profile.full_name if profile else "") or self.email or self.username


class AdministratorManager(UserManager):
    def get_queryset(self):
        return super().get_queryset().filter(is_staff=True)


class Administrator(User):
    """Cuentas que pueden entrar al panel de administración."""

    objects = AdministratorManager()

    class Meta:
        proxy = True
        verbose_name = "administrador"
        verbose_name_plural = "administradores"
