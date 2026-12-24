from django.core.files.storage import default_storage
from django.db import migrations, transaction


AVATARS = "profiles/avatars"


def delete_photos(apps, schema_editor):
    """Borra las fotos guardadas una vez confirmado el cambio en la base de datos."""

    def delete_files():
        if not default_storage.exists(AVATARS):
            return
        for name in default_storage.listdir(AVATARS)[1]:
            default_storage.delete(f"{AVATARS}/{name}")

    transaction.on_commit(delete_files, using=schema_editor.connection.alias)


class Migration(migrations.Migration):
    dependencies = [("users", "0008_fill_university_from_email")]

    operations = [
        migrations.RemoveField(model_name="userprofile", name="academic_program"),
        migrations.RemoveField(model_name="userprofile", name="bio"),
        migrations.RemoveField(model_name="userprofile", name="avatar"),
        migrations.RunPython(delete_photos, migrations.RunPython.noop),
    ]
