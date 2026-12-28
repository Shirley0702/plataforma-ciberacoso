from django.core.management.base import BaseCommand

from apps.text_review.ml.classifier import search_hyperparameters


class Command(BaseCommand):
    help = "Busca los mejores parámetros de cada algoritmo con validación cruzada."

    def handle(self, *args, **options):
        for name, result in search_hyperparameters().items():
            self.stdout.write(
                f"{name}: {result['parameters']} "
                f"(F1 medio: {result['cross_validation_f1']:.3f})"
            )
