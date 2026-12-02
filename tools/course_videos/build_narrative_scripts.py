from __future__ import annotations

import json
from pathlib import Path


TOOLS_DIRECTORY = Path(__file__).resolve().parent
SOURCE_DIRECTORY = TOOLS_DIRECTORY / "scripts"
OUTPUT_DIRECTORY = TOOLS_DIRECTORY / "narrative_scripts"
VOICE = "es-EC-AndreaNeural"
RATE = "+0%"
MINIMUM_WORDS = 1_020

VIDEO_METADATA = {
    "autoridad-apoyo-animado": {
        "slug": "autoridad-apoyo-narrativo",
        "character": "Ana",
        "intro": (
            "Ana sale de una conversación universitaria con más preguntas que respuestas. No sabe todavía cómo "
            "nombrar lo ocurrido y teme que pedir ayuda haga crecer el problema. Esta historia muestra que buscar "
            "orientación no significa entregar el control. Ana avanzará paso a paso: primero recuperará calma, luego "
            "ordenará los hechos y finalmente conocerá opciones antes de escoger cualquier camino."
        ),
        "outro": (
            "Al terminar el recorrido, Ana no tiene que resolverlo todo de inmediato. Ahora sabe cómo alejarse de la "
            "presión, conservar información, preguntar por la confidencialidad y elegir compañía. Pedir apoyo puede ser "
            "una forma de recuperar posibilidades. La decisión sigue siendo suya y cada paso puede adaptarse a su "
            "seguridad, a su ritmo y a lo que necesite en ese momento."
        ),
    },
    "pares-presion-animado": {
        "slug": "pares-presion-narrativo",
        "character": "Mateo",
        "intro": (
            "Mateo disfruta compartir con su grupo, pero una tarde una broma comienza a sentirse diferente. Todos ríen "
            "y él duda si incomodarse significa no saber convivir. A través de su historia aprenderemos a distinguir una "
            "amistad que respeta límites de una presión que busca obediencia, silencio o exposición. No hace falta "
            "etiquetar a nadie para observar lo que está ocurriendo."
        ),
        "outro": (
            "Mateo comprende que pertenecer a un grupo no exige aceptar cada reto, entregar privacidad ni soportar una "
            "burla repetida. Una relación saludable permite decir no, reparar un error y pedir apoyo sin represalias. "
            "Observar la repetición, el consentimiento y el impacto le permite decidir con claridad. Su seguridad y su "
            "dignidad también forman parte de la convivencia universitaria."
        ),
    },
    "pares-apoyo-animado": {
        "slug": "pares-apoyo-narrativo",
        "character": "Mateo",
        "intro": (
            "Mateo nota que una compañera se ha alejado del grupo y ya no participa como antes. Quiere ayudar, pero no "
            "sabe si preguntar, intervenir o quedarse en silencio. Esta historia enseña a acompañar sin invadir, sin "
            "difundir información y sin tomar decisiones por otra persona. El apoyo útil comienza con una conversación "
            "respetuosa y una pregunta sencilla sobre lo que la otra persona necesita."
        ),
        "outro": (
            "Mateo descubre que acompañar no consiste en investigar ni enfrentarse impulsivamente con alguien. Consiste "
            "en escuchar, proteger la privacidad, ofrecer opciones y estar disponible. Cuando existe una emergencia, se "
            "busca ayuda inmediata; fuera de ella, se respeta el ritmo de la persona. Una comunidad segura se construye "
            "cuando nadie necesita atravesar una situación difícil en aislamiento."
        ),
    },
    "digital-consentimiento-animado": {
        "slug": "digital-consentimiento-narrativo",
        "character": "Killa",
        "intro": (
            "Killa recibe un mensaje que parece cariñoso: alguien cercano quiere conocer su contraseña para demostrar "
            "confianza. La petición suena pequeña, pero abre una pregunta importante. ¿La cercanía permite acceder a todo? "
            "En esta historia veremos cómo funciona el consentimiento digital, por qué debe ser libre y reversible, y "
            "cómo proteger la privacidad sin convertir el cuidado en una discusión interminable."
        ),
        "outro": (
            "Killa termina la historia con una idea clara: compartir afecto no significa renunciar a la privacidad. El "
            "consentimiento debe existir para cada acción, puede cambiar y nunca se obtiene mediante culpa o insistencia. "
            "Contraseñas, fotografías y ubicaciones merecen decisiones separadas. Establecer un límite digital no es "
            "ocultar algo; es conservar autonomía y construir relaciones donde la confianza no necesita vigilancia."
        ),
    },
    "digital-control-animado": {
        "slug": "digital-control-narrativo",
        "character": "Killa",
        "intro": (
            "El teléfono de Killa comienza a llenarse de preguntas: dónde está, con quién habla y por qué tardó en "
            "responder. Al principio parecen mensajes de preocupación. Después aparecen exigencias, comprobaciones y "
            "enojo. Esta historia ayuda a reconocer cuándo una herramienta de comunicación se transforma en una forma de "
            "control y cómo recuperar seguridad sin borrar información importante ni aumentar el riesgo."
        ),
        "outro": (
            "Killa aprende que la disponibilidad permanente no es una obligación. Puede revisar permisos, cerrar sesiones, "
            "cambiar accesos y pedir apoyo antes de realizar cambios que puedan provocar una reacción. También puede guardar "
            "evidencia completa en un lugar seguro. Recuperar privacidad se hace con un plan, no con culpa. La tecnología "
            "debe ampliar posibilidades, no reducir la libertad de una persona."
        ),
    },
    "diversidad-derechos-animado": {
        "slug": "diversidad-derechos-narrativo",
        "character": "Sam",
        "intro": (
            "Sam llega a una actividad universitaria esperando participar como cualquier estudiante. Sin embargo, una "
            "serie de comentarios, formularios y decisiones comienza a hacerle sentir que debe explicar constantemente "
            "quién es. Esta historia muestra cómo reconocer un trato respetuoso, qué significa la igualdad en la vida "
            "cotidiana y por qué la identidad de una persona nunca debe convertirse en permiso para excluirla."
        ),
        "outro": (
            "Sam entiende que el respeto no depende de que todas las personas piensen o vivan igual. Depende de reconocer "
            "dignidad, privacidad y participación. Puede corregir información, pedir que se use su nombre, registrar una "
            "barrera y buscar orientación. La diversidad no es un problema que alguien deba justificar. Una comunidad "
            "educativa mejora cuando sus reglas permiten aprender y participar sin esconder la propia identidad."
        ),
    },
    "diversidad-apoyo-animado": {
        "slug": "diversidad-apoyo-narrativo",
        "character": "Sam",
        "intro": (
            "Una compañera comparte con Sam una experiencia de exclusión y le pide que no la cuente todavía. Sam quiere "
            "apoyarla, pero teme equivocarse o quedarse corto. A lo largo de esta historia veremos cómo escuchar sin "
            "interrogar, respetar la identidad y la privacidad, intervenir de manera segura y conectar a una persona con "
            "recursos sin convertir el acompañamiento en una decisión impuesta."
        ),
        "outro": (
            "Sam descubre que ser aliado no significa hablar por encima de otra persona. Significa escuchar, preguntar qué "
            "apoyo sería útil, corregir una conducta sin exponer información privada y sostener cambios cotidianos. Si existe "
            "riesgo inmediato, se busca ayuda; en los demás casos se respeta la autonomía. La inclusión se vuelve real cuando "
            "la comunidad transforma sus acciones, no solamente sus discursos."
        ),
    },
    "prevencion-phishing-animado": {
        "slug": "prevencion-phishing-narrativo",
        "character": "Diego",
        "intro": (
            "Diego recibe un correo urgente que anuncia el bloqueo de su cuenta universitaria. El mensaje tiene colores "
            "conocidos, un botón llamativo y apenas unos minutos para actuar. Parece convincente, precisamente porque fue "
            "diseñado para apresurarlo. Esta historia convierte ese momento en un método práctico para verificar mensajes, "
            "evitar enlaces engañosos y responder con calma incluso cuando la amenaza parece inmediata."
        ),
        "outro": (
            "Diego no necesita memorizar todos los fraudes posibles. Le basta con aplicar una rutina: detenerse, revisar el "
            "remitente, abrir el servicio desde una dirección conocida y consultar por un canal independiente. Si ya hizo "
            "clic, puede cerrar la página, cambiar credenciales desde un dispositivo seguro y avisar. La rapidez útil aparece "
            "después de verificar, no después de obedecer la urgencia del mensaje."
        ),
    },
    "prevencion-cuentas-animado": {
        "slug": "prevencion-cuentas-narrativo",
        "character": "Diego",
        "intro": (
            "Diego utiliza la misma contraseña en varias plataformas porque recordarlas todas parece imposible. Un día una "
            "notificación muestra un acceso que no reconoce y comprende que una sola clave conecta demasiadas puertas. Esta "
            "historia explica cómo construir una protección realista: contraseñas únicas, verificación en dos pasos, revisión "
            "de sesiones y recuperación segura, sin depender de una memoria perfecta."
        ),
        "outro": (
            "Diego termina con un sistema sencillo: un gestor confiable conserva claves únicas, la verificación adicional "
            "protege los accesos importantes y los códigos de recuperación permanecen fuera del teléfono. También revisa "
            "sesiones y datos de contacto. La seguridad no consiste en no cometer errores. Consiste en reducir el impacto, "
            "detectar cambios a tiempo y saber exactamente qué hacer para recuperar una cuenta."
        ),
    },
}

TRANSITIONS = (
    "{character} descubre una pista importante: {idea}. ",
    "En la siguiente escena, {character} observa algo concreto: {idea}. ",
    "La historia cambia cuando {character} reconoce esto: {idea}. ",
    "Aquí aparece una idea que {character} puede usar: {idea}. ",
)


def load_sources() -> dict[str, dict]:
    videos: dict[str, dict] = {}
    for path in sorted(SOURCE_DIRECTORY.glob("*.json")):
        for video in json.loads(path.read_text(encoding="utf-8")):
            videos[video["slug"]] = video
    return videos


def build_video(source: dict, metadata: dict) -> dict:
    scenes = [{"image": "scene-01.jpg", "narration": metadata["intro"]}]
    for index, chapter in enumerate(source["chapters"], start=2):
        idea = chapter["on_screen"].strip().rstrip(".")
        transition = TRANSITIONS[(index - 2) % len(TRANSITIONS)].format(
            character=metadata["character"],
            idea=idea[0].lower() + idea[1:],
        )
        scenes.append({
            "image": f"scene-{index:02d}.jpg",
            "narration": transition + chapter["narration"],
        })
    scenes.append({"image": "scene-16.jpg", "narration": metadata["outro"]})
    video = {
        "slug": metadata["slug"],
        "title": source["title"],
        "module": source["module"],
        "voice": VOICE,
        "rate": RATE,
        "scenes": scenes,
    }
    word_count = sum(len(scene["narration"].split()) for scene in scenes)
    if word_count < MINIMUM_WORDS:
        raise ValueError(f"{video['slug']} solo tiene {word_count} palabras.")
    return video


def main() -> None:
    OUTPUT_DIRECTORY.mkdir(parents=True, exist_ok=True)
    sources = load_sources()
    for source_slug, metadata in VIDEO_METADATA.items():
        video = build_video(sources[source_slug], metadata)
        output_path = OUTPUT_DIRECTORY / f"{video['slug']}.json"
        output_path.write_text(
            json.dumps(video, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
        word_count = sum(len(scene["narration"].split()) for scene in video["scenes"])
        print(f"Guion creado: {video['slug']} ({word_count} palabras)", flush=True)


if __name__ == "__main__":
    main()
