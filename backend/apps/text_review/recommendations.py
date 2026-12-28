import re
from dataclasses import dataclass

from apps.courses.models import CourseUnit

from .ml.preprocessing import normalize_spanish_text


@dataclass(frozen=True)
class ContextPattern:
    key: str
    label: str
    # Expresiones regulares que deben empezar en el inicio de una palabra.
    terms: tuple[str, ...]
    recommendation: str


CONTEXT_PATTERNS = (
    ContextPattern(
        key="hostility",
        label="Mensaje de odio directo",
        terms=(
            r"(?:todos|todas) (?:te|la|lo|los|las|me|nos) odian\b",
            r"nadie (?:te|la|lo|me) (?:quiere|soporta|aguanta)(?: (?:aquí|en )|[.,;!]|$)",
            r"(?:das|dan|me das) asco\b",
            r"mátate\b",
            r"suicídate\b",
            r"ojalá (?:te mueras|se muera|no existieras)\b",
            r"no (?:deberías|mereces) (?:existir|vivir)\b",
            r"cállate,? (?:negr|indi|gord|cholo|chola|maric|estúpid|idiot|put)",
            r"(?:eres|son) (?:una? |unos? |unas? )?(?:basura|asco|inútil|estorbo|estúpid|idiot|imbécil)",
        ),
        recommendation=(
            "Un mensaje así no es culpa de quien lo recibe. No lo enfrentes a solas y "
            "cuéntaselo hoy a alguien de confianza."
        ),
    ),
    ContextPattern(
        key="insults",
        label="Insultos o burlas",
        terms=("insult", "burl", "humill", "ridiculiz"),
        recommendation=(
            "No respondas al insulto: guarda el mensaje con su fecha y decide con apoyo "
            "si pones un límite, bloqueas o reportas."
        ),
    ),
    ContextPattern(
        key="pressure",
        label="Presión o amenaza",
        terms=(
            "amenaz",
            r"obliga(?:n|ba|ban|do|da|ron|r|rme|rnos)?\b",
            "obligó",
            r"presion(?:a|an|aba|aron|ado|ada|ar|arme|ándome)\b",
            "presionó",
            "chantaj",
            r"si no (?:haces|hago|acepto|salgo|voy|mando|envío|quiero)\b",
            r"(?:te|me|lo|la|nos|los|las) (?:voy|va|van) a (?:matar|golpear|pegar)",
        ),
        recommendation=(
            "Si existe presión o una amenaza, evita negociar a solas y busca apoyo "
            "antes de responder."
        ),
    ),
    ContextPattern(
        key="privacy",
        label="Privacidad o difusión",
        terms=(
            "foto",
            r"capturas?\b",
            r"public(?:ar|aron|ó|an|ado|ada)\b",
            r"compart(?:ir|ieron|ió)\b",
            "difund",
            r"privad[oa]s?\b",
            "contraseña",
        ),
        recommendation=(
            "Revisa la privacidad de tus cuentas, cambia accesos comprometidos y "
            "conserva enlaces o capturas completas sin volver a difundir el contenido."
        ),
    ),
    ContextPattern(
        key="repetition",
        label="Situación repetida",
        terms=(
            r"cada (?:día|semana|noche|clase)\b",
            "todos los días",
            "todas las (?:semanas|noches|clases)",
            "otra vez",
            r"(?:varias|muchas) veces\b",
            "continúa",
            "continuan",
            r"repite[n]?\b",
            r"insist(?:e|en|ía|ían|ió|ieron)\b",
        ),
        recommendation=(
            "Anota fechas y canales para construir una secuencia clara de lo ocurrido."
        ),
    ),
    ContextPattern(
        key="exclusion",
        label="Exclusión o presión grupal",
        # La palabra «grupo» sola no basta: también aparece en situaciones cotidianas.
        terms=(
            "exclu",
            r"(?:dejar|dejaron|dejan|dejado) fuera\b",
            r"(?:sacaron|sacan|sacó|echaron|expulsaron) del? ",
            r"grupo (?:me|lo|la|nos) ",
            r"a[ií]sla(?:r|n|do|da|ron)\b",
            "novatada",
        ),
        recommendation=(
            "Identifica una persona del entorno académico que pueda acompañarte y "
            "ayudar a detener la exclusión sin exponerte."
        ),
    ),
    ContextPattern(
        key="authority",
        label="Relación de autoridad",
        terms=(
            "profesor",
            r"tutor(?:a|es|as)?\b",
            "docente",
            r"jef[ea]s?\b",
            r"calificaci(?:ón|ones)\b",
            # «Se nota que…» es el verbo, no la calificación.
            r"(?<!se )notas?\b",
        ),
        recommendation=(
            "Conserva las instrucciones y comunicaciones académicas, y utiliza un "
            "canal institucional distinto si necesitas acompañamiento."
        ),
    ),
)

ROUTE_RECOMMENDATIONS = {
    "acoso-vertical": (
        "En tu ruta encontrarás formas de documentar límites y pedir acompañamiento "
        "cuando existe una relación de autoridad."
    ),
    "acoso-horizontal": (
        "Tu ruta incluye decisiones para afrontar presión grupal y fortalecer una red "
        "de apoyo entre pares."
    ),
    "acoso-tecnologico": (
        "Tu ruta profundiza en privacidad, evidencia digital y controles de seguridad."
    ),
    "acoso-vulnerabilidad": (
        "Tu ruta trabaja límites, trato digno y búsqueda de apoyo ante sesgos o "
        "comentarios sobre características personales."
    ),
}


def detect_contexts(text: str) -> list[str]:
    normalized_text = normalize_spanish_text(text)
    return [
        pattern.key
        for pattern in CONTEXT_PATTERNS
        if any(re.search(rf"\b(?:{term})", normalized_text) for term in pattern.terms)
    ]


def has_explicit_signals(context_keys: list[str]) -> bool:
    """Señales que nombran el daño: no pueden presentarse como «sin señales claras»."""
    keys = set(context_keys)
    return bool(keys & {"hostility", "insults", "pressure", "exclusion"}) or {
        "authority",
        "repetition",
    } <= keys


def context_labels(context_keys: list[str]) -> list[str]:
    labels = {pattern.key: pattern.label for pattern in CONTEXT_PATTERNS}
    return [labels[key] for key in context_keys if key in labels]


def build_recommendations(
    *,
    needs_attention: bool,
    attention_level: str,
    context_keys: list[str],
    recommended_unit: CourseUnit | None,
) -> list[str]:
    if needs_attention:
        recommendations = [
            "Conserva el contexto completo, las fechas y los enlaces si hacerlo no aumenta el riesgo.",
            "Comparte la situación con una persona de confianza o con bienestar estudiantil.",
        ]
    else:
        recommendations = [
            "Observa el contexto, la repetición y si la situación cambia después de expresar un límite.",
            "Puedes conservar el mensaje y comentarlo con una persona de confianza aunque no aparezcan señales claras.",
        ]

    if attention_level == "high":
        recommendations.insert(
            0,
            "Prioriza tu seguridad y evita una confrontación directa si la situación puede escalar.",
        )

    recommendations.extend(
        pattern.recommendation
        for pattern in CONTEXT_PATTERNS
        if pattern.key in context_keys
    )
    if recommended_unit:
        recommendations.append(
            ROUTE_RECOMMENDATIONS.get(
                recommended_unit.slug,
                f"Continúa con tu ruta educativa: {recommended_unit.title}.",
            )
        )
    return list(dict.fromkeys(recommendations))
