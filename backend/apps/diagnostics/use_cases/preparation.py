"""Nivel de orientación preventiva: seis dimensiones y qué reforzar primero."""

from collections import defaultdict

from ..models import DiagnosticDimension

MAXIMUM_WEIGHT = 3
MAXIMUM_RECOMMENDATIONS = 3
HIGH_FROM = 75
MEDIUM_FROM = 45

LEVEL_LABELS = {"high": "Alto", "medium": "Medio", "initial": "Inicial"}

# Qué hacer según el nivel y dónde seguir (vista de la plataforma).
RECOMMENDATIONS = {
    DiagnosticDimension.WARNING_SIGNS: {
        "action": "guidance",
        "medium": "Si algo se repite, te incomoda o trae amenazas, no esperes a que empeore.",
        "initial": "Fíjate en tres señales de ciberacoso: se repite, hace daño y cuesta detenerlo.",
    },
    DiagnosticDimension.ONLINE_COEXISTENCE: {
        "action": "course",
        "medium": "Antes de responder con enojo, habla del tema y no de la persona.",
        "initial": "Ante una burla en un chat, no la compartas ni la celebres: cambia el tono.",
    },
    DiagnosticDimension.PRIVACY: {
        "action": "course",
        "medium": "Activa la verificación en dos pasos en tus cuentas principales.",
        "initial": "Cambia las claves que otras personas conocen y no compartas códigos.",
    },
    DiagnosticDimension.HELP_SEEKING: {
        "action": "resources",
        "medium": "Decide hoy a quién le escribirías si algo te hace sentir mal.",
        "initial": "Pedir ayuda no te obliga a denunciar: empieza por alguien de confianza.",
    },
    DiagnosticDimension.EXPOSURE: {
        "action": "course",
        "medium": "Revisa quién puede ver tus publicaciones y tu ubicación.",
        "initial": "Pon tus cuentas en privado y acepta solo a quienes conoces.",
    },
    DiagnosticDimension.OWN_CONDUCT: {
        "action": "course",
        "medium": "Pide permiso antes de compartir algo de otra persona.",
        "initial": "Si algo tuyo hizo daño, bórralo, discúlpate y pide que no lo compartan.",
    },
}


def level_for(percentage):
    if percentage >= HIGH_FROM:
        return "high"
    return "medium" if percentage >= MEDIUM_FROM else "initial"


def _percentage(weights):
    """100 = todas las respuestas protegen; 0 = todas aumentan el riesgo."""
    return round(100 - sum(weights) / (len(weights) * MAXIMUM_WEIGHT) * 100)


def build_preparation(options):
    """Resume las respuestas por dimensión. Es None si ninguna pregunta tiene dimensión."""
    weights = defaultdict(list)
    for option in options:
        if option.question.dimension:
            weights[option.question.dimension].append(option.weight)
    if not weights:
        return None
    dimensions = [
        {"key": key, "percentage": _percentage(weights[key])}
        for key in DiagnosticDimension.values
        if key in weights
    ]
    for dimension in dimensions:
        dimension["level"] = level_for(dimension["percentage"])
    # Cada dimensión pesa lo mismo, aunque tenga más o menos preguntas.
    overall = round(sum(item["percentage"] for item in dimensions) / len(dimensions))
    return {
        "percentage": overall,
        "level": level_for(overall),
        "dimensions": dimensions,
    }


def present_preparation(preparation):
    """Añade nombres y recomendaciones. Los resultados anteriores no tienen este dato."""
    if not preparation:
        return None
    dimensions = [
        {
            **item,
            "label": DiagnosticDimension(item["key"]).label,
            "level_label": LEVEL_LABELS[item["level"]],
        }
        for item in preparation["dimensions"]
    ]
    to_reinforce = sorted(
        (item for item in dimensions if item["level"] != "high"),
        key=lambda item: item["percentage"],
    )[:MAXIMUM_RECOMMENDATIONS]
    return {
        "percentage": preparation["percentage"],
        "level": preparation["level"],
        "level_label": LEVEL_LABELS[preparation["level"]],
        "dimensions": dimensions,
        "recommendations": [
            {
                "key": item["key"],
                "label": item["label"],
                "text": RECOMMENDATIONS[item["key"]][item["level"]],
                "action": RECOMMENDATIONS[item["key"]]["action"],
            }
            for item in to_reinforce
        ],
    }
