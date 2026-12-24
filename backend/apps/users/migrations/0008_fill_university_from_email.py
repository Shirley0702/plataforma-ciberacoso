from django.db import migrations

from apps.users.university_email import university_name_for


def fill_university(apps, schema_editor):
    """Completa la universidad de las cuentas anteriores; no cambia la que ya estaba escrita."""

    UserProfile = apps.get_model("users", "UserProfile")
    for profile in UserProfile.objects.filter(university="").select_related("user"):
        name = university_name_for(profile.user.email)
        if name:
            profile.university = name
            profile.save(update_fields=("university",))


class Migration(migrations.Migration):
    dependencies = [("users", "0007_password_reset")]

    operations = [migrations.RunPython(fill_university, migrations.RunPython.noop)]
