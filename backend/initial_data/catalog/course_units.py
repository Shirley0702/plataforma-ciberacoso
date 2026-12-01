"""Contenido formativo interactivo de las rutas de aprendizaje."""


def _guided(title, summary, content, cards, duration=6):
    return {
        "title": title,
        "summary": summary,
        "content": content,
        "duration": duration,
        "interaction_type": "guided",
        "interaction_prompt": f"Encuentra en la escena tres señales relacionadas con «{title}» y abre cada marcador para comprender qué observar.",
        "interaction_config": {
            "cards": cards,
            "completion_message": "Puedes volver a estas ideas cuando necesites comprobar una situación con calma.",
        },
    }


def _video(
    title,
    summary,
    content,
    video_url,
    source_url,
    duration=5,
):
    return {
        "title": title,
        "summary": summary,
        "content": content,
        "duration": duration,
        "interaction_type": "video",
        "interaction_prompt": "Mira el video completo antes de continuar con los puzzles de la unidad.",
        "interaction_config": {
            "video_url": video_url,
            "video_watch_url": source_url,
            "video_title": title,
            "source_label": "Ministerio de Educación del Ecuador",
            "source_country": "Ecuador",
        },
    }


def _choice(interaction_type, title, summary, content, prompt, options, duration=7):
    return {
        "title": title,
        "summary": summary,
        "content": content,
        "duration": duration,
        "interaction_type": interaction_type,
        "interaction_prompt": prompt,
        "interaction_config": {"options": options},
    }


def _item_activity(
    interaction_type,
    title,
    summary,
    content,
    prompt,
    items,
    completion_feedback,
    duration=6,
    privacy_note="",
):
    return {
        "title": title,
        "summary": summary,
        "content": content,
        "duration": duration,
        "interaction_type": interaction_type,
        "interaction_prompt": prompt,
        "interaction_config": {
            "items": items,
            "completion_feedback": completion_feedback,
            "privacy_note": privacy_note,
        },
    }


def _option(option_id, label, feedback, recommended=False):
    option = {
        "id": option_id,
        "label": label,
        "feedback": feedback,
    }
    if recommended:
        option["recommended"] = True
    return option


def _item(item_id, label, detail, visual=""):
    item = {"id": item_id, "label": label, "detail": detail}
    if visual:
        item["visual"] = visual
    return item


def _quiz(text, options, correct_index):
    return {"text": text, "options": options, "correct_index": correct_index}


COMMON_QUIZ = (
    _quiz(
        "Si actuar directamente puede aumentar el riesgo, ¿qué opción es más segura?",
        (
            "Responder de inmediato y sin acompañamiento",
            "Buscar apoyo y usar un canal seguro",
            "Eliminar toda la información disponible",
        ),
        1,
    ),
    _quiz(
        "¿Cuándo se debe pedir ayuda urgente?",
        (
            "Cuando existe peligro inmediato o una amenaza a la integridad",
            "Solo después de completar todo el curso",
            "Únicamente cuando muchas personas conocen la situación",
        ),
        0,
    ),
)


COURSE_UNITS = (
    {
        "slug": "acoso-vertical",
        "title": "Límites en Relaciones de Autoridad",
        "description": "Practica cómo reconocer límites, conservar hechos y pedir acompañamiento ante una relación de autoridad.",
        "duration": 46,
        "learning_items": (
            _video(
                "Video Ecuador: el conflicto puede convertirse en aprendizaje",
                "Reconoce cómo el diálogo y la cultura de paz ayudan a resolver diferencias sin normalizar un trato dañino.",
                "Este recurso ecuatoriano abre la unidad diferenciando un conflicto que puede dialogarse de una conducta que cruza límites. Después practicarás cómo observar el uso de la autoridad y decidir sin exponerte.",
                "https://recursos.educacion.gob.ec/wp-content/uploads/2023/Sala%20de%20profes/bgu/El%20conflicto%20una%20oportunidad%20-%20Sala%20de%20Profes%20-%20Bachillerato.mp4",
                "https://recursos.educacion.gob.ec/red/el-conflicto-una-oportunidad/",
            ),
            _guided(
                "Exigencia académica o trato que cruza un límite",
                "Compara una corrección válida con una conducta que causa daño.",
                "Una calificación baja o una corrección exigente no significan por sí solas que exista un problema. Importa cómo se usa la autoridad, si la conducta se repite y si puedes preguntar sin recibir represalias.",
                (
                    {"title": "Se centra en el trabajo", "body": "Una corrección saludable explica criterios, señala el producto académico y permite aclaraciones."},
                    {"title": "Ataca a la persona", "body": "Insultos, burlas públicas o comentarios sobre tu capacidad no son una forma necesaria de enseñar."},
                    {"title": "Usa el poder para presionar", "body": "Amenazar con notas u oportunidades para obtener obediencia personal es una señal importante."},
                ),
            ),
            _choice(
                "decision",
                "Decide sin exponerte",
                "Observa las consecuencias de tres respuestas posibles.",
                "No tienes que reaccionar de inmediato. Una respuesta segura protege tu bienestar y conserva opciones para pedir ayuda.",
                "Un tutor ridiculiza un avance frente al grupo y advierte que reclamar puede afectar la nota. ¿Qué harías primero?",
                (
                    _option("responder-solo", "Enfrentarlo a solas y responder con otra amenaza.", "Puede aumentar el riesgo y dejarte sin acompañamiento. Tomar una pausa también es una decisión válida."),
                    _option("registrar-apoyo", "Anotar lo ocurrido, conservar mensajes y hablar con una persona de confianza.", "Esta opción conserva hechos y evita que tengas que afrontar la situación sin apoyo.", recommended=True),
                    _option("borrar-ignorar", "Borrar los mensajes y tratar de olvidar lo ocurrido.", "Alejarte puede darte calma momentánea, pero borrar la información limita tus opciones. Puedes conservarla sin revisarla constantemente."),
                ),
            ),
            _video(
                "Video Ecuador: reconocer una situación que necesita protección",
                "Observa cómo una estudiante identifica una conducta inapropiada de una persona con autoridad y busca apoyo.",
                "El segundo video amplía lo aprendido: algunas situaciones no se resuelven con una conversación directa. A continuación usarás hechos observables, practicarás un límite seguro y ordenarás una ruta acompañada.",
                "https://recursos.educacion.gob.ec/wp-content/uploads/2023/sexualipedia/EPISODIO19-converted.mp4",
                "https://recursos.educacion.gob.ec/red/la-violencia-escolar/",
            ),
            _item_activity(
                "matching",
                "Mapa de señales observables",
                "Revisa hechos concretos sin culparte ni sacar conclusiones apresuradas.",
                "No necesitas decidir aquí cómo llamar a la situación. El objetivo es separar hechos observables de suposiciones.",
                "Marca cada elemento después de leer cómo puede ayudarte:",
                (
                    _item("criterio", "¿La corrección se basó en criterios conocidos?", "Permite distinguir una evaluación académica de un ataque personal.", "document"),
                    _item("repeticion", "¿La conducta ocurrió más de una vez?", "La repetición ayuda a reconocer un patrón, aunque un hecho grave también merece atención.", "repeat"),
                    _item("represalia", "¿Hubo amenaza sobre notas u oportunidades?", "Una posible represalia cambia el nivel de seguridad con el que conviene actuar.", "opportunity"),
                    _item("impacto", "¿Cambió tu forma de asistir, participar o estudiar?", "El impacto importa incluso cuando otras personas minimizan lo ocurrido.", "compass"),
                ),
                "Ya tienes cuatro preguntas concretas para ordenar la situación sin exigirte una respuesta inmediata.",
            ),
            _choice(
                "practice",
                "Ensaya una respuesta segura",
                "Elige una frase y observa qué protege.",
                "Poner un límite no siempre es seguro ni obligatorio. Puedes usar una frase, escribir por un canal formal o pedir que alguien te acompañe.",
                "Si fuera seguro responder, ¿qué frase mantiene el límite y se centra en hechos?",
                (
                    _option("amenaza", "Si vuelve a hacerlo, voy a perjudicarlo también.", "Una amenaza puede escalar la situación y alejar la conversación de los hechos."),
                    _option("limite", "Necesito que la retroalimentación se centre en mi trabajo y en los criterios de la materia.", "La frase describe el límite sin revelar información personal ni iniciar una confrontación.", recommended=True),
                    _option("culpa", "Seguramente todo es mi culpa; no volveré a preguntar.", "Tener dudas o pedir criterios no te convierte en responsable de un trato humillante."),
                ),
            ),
            _item_activity(
                "safety_plan",
                "Puzzle: responde sin quedar a solas",
                "Ordena una secuencia que conserva tu seguridad y tus opciones.",
                "Cuando una persona con autoridad cruza un límite, no tienes que resolverlo en una confrontación. Primero recupera calma; después conserva hechos y busca compañía.",
                "Ordena los pasos desde la primera acción hasta la última:",
                (
                    _item("pausa", "Pausa y sal de la conversación si no te sientes seguro.", "No estás obligado a responder en ese momento ni a permanecer a solas.", "pause"),
                    _item("evidencia", "Conserva los hechos sin difundirlos.", "Guarda fechas, instrucciones, correos o mensajes completos en un lugar privado.", "document"),
                    _item("persona", "Busca a una persona de confianza.", "El acompañamiento evita que tengas que ordenar la situación sin apoyo.", "support"),
                    _item("canal", "Consulta un canal universitario acompañado.", "Puedes pedir orientación antes de decidir si realizarás otra acción.", "compass"),
                ),
                "Construiste una secuencia que prioriza tu seguridad y evita que afrontes la situación a solas.",
                privacy_note="No guardes aquí nombres, capturas ni información personal.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué caracteriza una retroalimentación académica saludable?", ("Se enfoca en criterios y permite aclaraciones", "Expone errores para avergonzar", "Exige disponibilidad sin límites"), 0),
            _quiz("¿Qué dato ayuda a reconocer un patrón en una relación de autoridad?", ("La popularidad del profesor", "La repetición y las posibles represalias", "El tamaño del aula"), 1),
            _quiz("¿Qué acción conserva mejor tus opciones?", ("Borrar los mensajes", "Publicar todo de inmediato", "Guardar el contexto y buscar acompañamiento"), 2),
            *COMMON_QUIZ,
        ),
    },
    {
        "slug": "acoso-horizontal",
        "title": "Convivencia y Presión entre Pares",
        "description": "Practica límites, apoyo entre compañeros y respuestas seguras ante exclusión o presión grupal.",
        "duration": 45,
        "learning_items": (
            _video(
                "Video Ecuador: qué es el bullying y cómo pedir ayuda",
                "Aprende a distinguir una diferencia puntual de un patrón repetido que afecta a una persona.",
                "El video ecuatoriano presenta formas en las que puede manifestarse la presión entre pares y recuerda que pedir ayuda es una opción válida. Después compararás señales y practicarás una respuesta como compañero seguro.",
                "https://recursos.educacion.gob.ec/wp-content/uploads/2023/sexualipedia/amaze/4/QueEsBullying_esp.mp4",
                "https://recursos.educacion.gob.ec/red/que-es-el-bullying/",
            ),
            _guided(
                "Del desacuerdo a un patrón de presión",
                "Distingue un conflicto puntual de acciones repetidas contra una persona.",
                "No todos los desacuerdos entre compañeros son iguales. La repetición, la coordinación del grupo, la falta de consentimiento y el impacto permiten observar cuándo una situación necesita apoyo.",
                (
                    {"title": "Conflicto puntual", "body": "Hay una diferencia concreta y ambas personas pueden explicar lo ocurrido o buscar mediación."},
                    {"title": "Exclusión repetida", "body": "La misma persona queda fuera, recibe tareas menores o pierde información en varias ocasiones."},
                    {"title": "Presión para pertenecer", "body": "Se exige aceptar bromas, retos o humillaciones para conservar un lugar en el grupo."},
                ),
            ),
            _choice(
                "decision",
                "Actúa como compañero seguro",
                "Practica una respuesta que apoye sin aumentar la exposición.",
                "Ayudar no significa enfrentarte solo al grupo. Puedes interrumpir la difusión, acercarte en privado y buscar apoyo.",
                "Un equipo comparte una burla sobre un compañero y le oculta información del proyecto. ¿Qué harías?",
                (
                    _option("reenviar", "Reenviar la burla para preguntar qué opinan otros.", "Aunque la intención sea consultar, reenviar aumenta la exposición."),
                    _option("apoyo-privado", "No difundirla, hablar en privado con el compañero y acordar juntos a quién pedir apoyo.", "Esta opción reduce la exposición y devuelve a la persona parte del control sobre los siguientes pasos.", recommended=True),
                    _option("enfrentar-grupo", "Insultar públicamente a todo el grupo.", "Puede aumentar el conflicto y el riesgo. Es posible marcar un límite sin responder con otra agresión."),
                ),
            ),
            _video(
                "Video Ecuador: acciones para detener una cadena de daño",
                "Identifica acciones concretas para no sostener una burla, exclusión o difusión entre compañeros.",
                "Este segundo recurso traslada la explicación a la acción. Las siguientes experiencias te ayudarán a revisar consentimiento y repetición, ensayar un límite y construir una secuencia de apoyo sin exponer a la persona.",
                "https://recursos.educacion.gob.ec/wp-content/uploads/2023/Sala%20de%20profes/inicial/Acciones%20que%20pueden%20realizar%20tus%20estudiantes%20para%20evitar%20el%20acoso%20escolar%20-%20Sala%20de%20Profes%20-%20Inicial.mp4",
                "https://recursos.educacion.gob.ec/red/acciones-que-pueden-realizar-tus-estudiantes-para-evitar-el-acoso-escolar/",
            ),
            _item_activity(
                "matching",
                "Señales de presión grupal",
                "Comprueba qué observar antes de actuar.",
                "Puedes usar esta lista tanto si la situación te ocurre a ti como si la observas en otra persona.",
                "Revisa cada señal:",
                (
                    _item("consentimiento", "La persona puede decir que no sin recibir castigo.", "El consentimiento deja de ser libre cuando negarse produce amenazas o exclusión.", "boundary"),
                    _item("repeticion", "La conducta se repite contra la misma persona.", "Un patrón repetido requiere una respuesta distinta a un comentario aislado.", "repeat"),
                    _item("coordinacion", "Varias personas participan o guardan información.", "La coordinación puede aumentar el aislamiento y el impacto académico.", "group"),
                    _item("salida", "Existe una forma segura de salir o pedir ayuda.", "Planear una salida evita que intervenir dependa solo de la confrontación.", "route"),
                ),
                "Ahora puedes observar el consentimiento, la repetición, la coordinación y una salida segura.",
            ),
            _choice(
                "practice",
                "Practica un límite entre compañeros",
                "Elige una frase breve que no culpe ni exponga.",
                "Una frase clara puede servir para detener una conducta o abrir una conversación privada. Si usarla no es seguro, busca apoyo.",
                "¿Qué frase respeta a la persona y marca un límite?",
                (
                    _option("normalizar", "No exageres, así nos llevamos todos.", "Minimizar puede hacer que la persona se sienta más aislada."),
                    _option("limite-grupo", "No voy a compartir eso. Si hay un problema con el proyecto, hablemos del trabajo.", "La frase detiene la difusión y devuelve la conversación a un asunto concreto.", recommended=True),
                    _option("exponer", "Voy a publicar quiénes hicieron esto para que aprendan.", "Publicar nombres puede escalar la situación y exponer también a la persona afectada."),
                ),
            ),
            _item_activity(
                "safety_plan",
                "Puzzle: corta la presión del grupo",
                "Ordena una forma de ayudar sin aumentar la exposición.",
                "Cuando una broma, exclusión o presión se repite, la persona puede sentirse obligada a aceptarla para pertenecer. Esta secuencia devuelve control sin enfrentar al grupo a solas.",
                "Ordena los pasos desde la primera acción hasta la última:",
                (
                    _item("cortar", "Detén el reenvío o la participación.", "No reaccionar, reenviar ni celebrar reduce el alcance de la presión.", "stop"),
                    _item("privado", "Acércate en privado y escucha.", "Evita pedir explicaciones frente al grupo o hablar en nombre de la persona.", "chat"),
                    _item("preguntar", "Pregunta qué apoyo desea.", "La persona decide si quiere compañía, registro de hechos o una consulta.", "help"),
                    _item("acompanar", "Acompaña al canal que elija.", "Un tutor, docente o profesional de bienestar puede orientar sin dejarla sola.", "compass"),
                ),
                "Ordenaste una respuesta que detiene la presión y devuelve control a la persona afectada.",
                privacy_note="Los nombres de tus contactos deben permanecer fuera de esta plataforma.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué diferencia un conflicto puntual de un patrón grupal?", ("Que ocurra entre estudiantes", "La repetición, coordinación e impacto", "Que suceda fuera del aula"), 1),
            _quiz("Si un compañero pide que una broma se detenga, ¿qué corresponde hacer?", ("Detenerla y respetar el límite", "Pedir que explique por qué", "Continuar si la mayoría se ríe"), 0),
            _quiz("¿Cómo se apoya sin aumentar la exposición?", ("Reenviando el contenido", "Publicando a los responsables", "Hablando en privado y acordando los siguientes pasos"), 2),
            *COMMON_QUIZ,
        ),
    },
    {
        "slug": "acoso-tecnologico",
        "title": "Bienestar y Seguridad Digital",
        "description": "Recupera control sobre contenido, cuentas y evidencia sin aumentar la difusión.",
        "duration": 48,
        "learning_items": (
            _video(
                "Video Ecuador: reflexiona antes de compartir",
                "Reconoce cómo una acción digital puede ampliar una situación entre estudiantes.",
                "El video ecuatoriano introduce ejemplos de interacción digital que permiten revisar consentimiento, alcance y participación. Después decidirás cómo detener una cadena sin multiplicar el contenido.",
                "https://recursos.educacion.gob.ec/wp-content/uploads/2023/Sala%20de%20profes/bgu/Reflexionando%20sobre%20el%20acoso%20escolar%20cibern%C3%A9tico%20entre%20estudiantes%20-%20Sala%20de%20Profes%20-%20Bachillerato.mp4",
                "https://recursos.educacion.gob.ec/red/reflexionando-sobre-el-acoso-escolar-cibernetico-entre-estudiantes/",
            ),
            _guided(
                "Control, consentimiento y alcance digital",
                "Comprende por qué una acción pequeña puede amplificar el impacto.",
                "En internet importa quién autorizó el contenido, cuántas personas pueden verlo y si es posible detener su circulación. Reaccionar, guardar o reenviar también puede aumentar el alcance.",
                (
                    {"title": "Consentimiento", "body": "Compartir una foto o captura requiere permiso, incluso si llegó a un grupo privado."},
                    {"title": "Alcance", "body": "Cada reenvío crea una nueva copia y reduce el control de la persona sobre el contenido."},
                    {"title": "Evidencia segura", "body": "Conservar una copia completa para pedir ayuda es distinto de difundirla entre más personas."},
                ),
            ),
            _choice(
                "decision",
                "Detén la cadena sin perder evidencia",
                "Elige una primera acción ante contenido que expone a alguien.",
                "No necesitas investigar por tu cuenta ni descargar más copias de las necesarias. Prioriza detener la difusión y usar canales seguros.",
                "Recibes en un grupo una captura privada usada para burlarse de un estudiante. ¿Qué haces primero?",
                (
                    _option("reenviar-prueba", "Reenviarla a varios amigos para tener testigos.", "Genera más copias y aumenta la exposición, aunque busques ayuda."),
                    _option("guardar-reportar", "Conservar el contexto necesario, no reenviar y consultar con la persona afectada o un canal seguro.", "Reduce la difusión, conserva evidencia y respeta el control de la persona afectada.", recommended=True),
                    _option("responder-insulto", "Insultar en el grupo a quien la publicó.", "Puede escalar la conversación y no elimina el contenido."),
                ),
            ),
            _video(
                "Video Ecuador: prevén el seguimiento digital insistente",
                "Aprende medidas concretas para reducir contacto no deseado y proteger tus espacios digitales.",
                "El segundo video muestra acciones preventivas frente al seguimiento insistente en medios digitales. A continuación revisarás accesos y privacidad, practicarás una respuesta breve y ordenarás una ruta para recuperar el control.",
                "https://recursos.educacion.gob.ec/wp-content/uploads/Eugenia/Prevenir/STALKING_PREVENIR.mp4",
                "https://recursos.educacion.gob.ec/red/stalking-prevenir/",
            ),
            _item_activity(
                "matching",
                "Protege evidencia y privacidad",
                "Revisa acciones digitales que mantienen opciones abiertas.",
                "No subas capturas a este curso. La lista sirve para recordar qué puedes hacer directamente en tu dispositivo.",
                "Lee y marca cada acción:",
                (
                    _item("contexto", "Conservar fecha, usuario, enlace y conversación completa.", "El contexto ayuda a comprender qué ocurrió sin editar el material original.", "document"),
                    _item("sesiones", "Revisar sesiones abiertas y cambiar accesos comprometidos.", "Cerrar sesiones desconocidas y usar verificación en dos pasos recupera control de la cuenta.", "sessions"),
                    _item("privacidad", "Revisar etiquetas, menciones y quién puede ver el contenido.", "Los ajustes reducen nuevas exposiciones mientras buscas apoyo.", "lock"),
                    _item("reporte", "Usar el reporte de la plataforma y un canal universitario.", "Los dos canales atienden partes distintas: retirar contenido y recibir acompañamiento.", "report"),
                ),
                "Tienes una secuencia que protege evidencia sin pedirte compartirla en esta plataforma.",
            ),
            _choice(
                "practice",
                "Practica una respuesta en un chat",
                "Elige un mensaje breve que reduzca la difusión.",
                "Responder con calma puede cortar la participación del grupo. Si hacerlo te expone, sal del chat y pide apoyo.",
                "¿Qué mensaje ayuda a detener la cadena?",
                (
                    _option("curiosidad", "¿Alguien tiene la captura completa? Envíenmela por interno.", "Solicitar más copias aumenta la difusión."),
                    _option("corte", "No compartamos contenido de otra persona sin permiso. Voy a detener el reenvío.", "El mensaje marca el límite y no repite el contenido.", recommended=True),
                    _option("amenaza", "Si no borran esto, publicaré información de todos.", "Responder con otra exposición puede aumentar el daño y el riesgo."),
                ),
            ),
            _item_activity(
                "safety_plan",
                "Puzzle: recupera el control digital",
                "Ordena una respuesta que protege la cuenta, la evidencia y tu bienestar.",
                "Una exposición digital puede hacerte sentir que perdiste todo control. Actuar en orden evita crear más copias y separa la seguridad de la cuenta del acompañamiento que también puedes necesitar.",
                "Ordena los pasos desde la primera acción hasta la última:",
                (
                    _item("acceso", "Protege el acceso a la cuenta.", "Cierra sesiones desconocidas, cambia la clave y activa un segundo factor.", "lock"),
                    _item("copia", "Conserva una copia privada con contexto.", "Guarda fecha, usuario y conversación sin reenviar el contenido.", "document"),
                    _item("plataforma", "Reporta y bloquea en la aplicación.", "Bloquear reduce el contacto; reportar solicita revisar o retirar el contenido.", "report"),
                    _item("apoyo", "Pide acompañamiento para decidir lo siguiente.", "Una persona de confianza o un servicio universitario puede ayudarte.", "support"),
                ),
                "Ordenaste una recuperación digital que evita nuevas copias y conserva opciones de apoyo.",
                privacy_note="Nunca escribas aquí contraseñas, usuarios, enlaces privados ni el contenido recibido.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué acción aumenta la difusión de contenido privado?", ("Conservar una copia privada", "Reenviarlo para conseguir testigos", "Usar el reporte de la plataforma"), 1),
            _quiz("¿Qué debe incluir una evidencia digital útil?", ("Solo una frase recortada", "Una versión editada", "Contexto, fecha, usuario y enlace cuando exista"), 2),
            _quiz("¿Qué ayuda a recuperar el control de una cuenta?", ("Cerrar sesiones desconocidas y activar un segundo factor", "Compartir la contraseña con amigos", "Responder públicamente con más información"), 0),
            *COMMON_QUIZ,
        ),
    },
    {
        "slug": "acoso-vulnerabilidad",
        "title": "Respeto a la Diversidad e Identidad",
        "description": "Practica cómo responder a prejuicios, proteger la privacidad y buscar un trato digno.",
        "duration": 46,
        "learning_items": (
            _video(
                "Video Ecuador: somos personas únicas y diversas",
                "Explora por qué las diferencias forman parte de la convivencia y todas las personas conservan los mismos derechos.",
                "El primer video ecuatoriano establece una base de respeto. Después observarás cómo un comentario, una decisión o una barrera pueden producir un trato distinto en la vida universitaria.",
                "https://recursos.educacion.gob.ec/wp-content/uploads/2023/sexualipedia/Oportunidades_curriculares/ARMADOC1.mp4",
                "https://recursos.educacion.gob.ec/red/video-somos-personas-unicas-y-diversas/",
            ),
            _guided(
                "Trato digno en situaciones cotidianas",
                "Reconoce comentarios y decisiones que se apoyan en prejuicios.",
                "Una conducta puede parecer pequeña y aun así repetirse o limitar oportunidades. Observa si se trata a la persona de forma distinta por su género, origen, discapacidad, orientación o situación económica.",
                (
                    {"title": "Comentario aislado", "body": "Puede corregirse cuando se marca el límite y no vuelve a repetirse."},
                    {"title": "Patrón de minimización", "body": "Las ideas de la misma persona se ignoran o ridiculizan por una característica personal."},
                    {"title": "Barrera concreta", "body": "Se niega una oportunidad, adaptación o participación debido a un prejuicio."},
                ),
            ),
            _choice(
                "decision",
                "Apoya sin hablar por la otra persona",
                "Practica una intervención que devuelve control.",
                "Apoyar no significa revelar información privada ni decidir por otra persona. Pregunta qué necesita y respeta su respuesta.",
                "En una reunión rechazan varias veces las ideas de una compañera con comentarios sobre su origen. ¿Qué harías?",
                (
                    _option("decidir-por-ella", "Presentar una queja con todos sus datos sin consultarle.", "La intención puede ser positiva, pero usar sus datos sin permiso le quita control."),
                    _option("devolver-idea", "Volver a la idea, pedir que se evalúe por su contenido y hablar con ella en privado después.", "Interrumpe el prejuicio sin exponer información adicional y permite acordar el siguiente paso.", recommended=True),
                    _option("broma", "Hacer otra broma sobre el grupo para equilibrar la situación.", "Responder con otro prejuicio mantiene una dinámica que puede dañar a más personas."),
                ),
            ),
            _video(
                "Video Ecuador: desafía los estereotipos",
                "Reconoce cómo una expectativa social puede limitar decisiones, oportunidades o bienestar.",
                "El segundo video conecta diversidad con relaciones de poder y estereotipos. Las siguientes experiencias te ayudarán a describir el trato con hechos, devolver la palabra y acompañar sin revelar información privada.",
                "https://recursos.educacion.gob.ec/wp-content/uploads/2023/sexualipedia/amaze/12.mp4",
                "https://recursos.educacion.gob.ec/red/desafiando-estereotipos/",
            ),
            _item_activity(
                "matching",
                "Observa el trato, no la intención",
                "Usa hechos para reconocer barreras y patrones.",
                "No necesitas demostrar qué pensaba otra persona. Puedes observar la conducta y su efecto.",
                "Revisa cada pregunta:",
                (
                    _item("comparacion", "¿A otras personas se les trata de la misma manera?", "Comparar situaciones semejantes permite observar diferencias de trato.", "balance"),
                    _item("repeticion", "¿El comentario o la exclusión se repite?", "La repetición muestra que no fue solo un error corregido.", "repeat"),
                    _item("oportunidad", "¿Se perdió una oportunidad o participación?", "Las consecuencias concretas ayudan a explicar el impacto.", "opportunity"),
                    _item("privacidad", "¿Se compartió información personal sin permiso?", "La identidad, salud o situación económica pertenecen a la persona.", "lock"),
                ),
                "Ahora puedes describir el trato y su impacto sin tener que adivinar intenciones.",
            ),
            _choice(
                "practice",
                "Practica una intervención respetuosa",
                "Elige una frase que se centre en el aporte y no exponga a nadie.",
                "Una intervención breve puede devolver el turno o pedir criterios. Si intervenir te pone en riesgo, registra el hecho y busca apoyo.",
                "¿Qué frase ayuda a restablecer un trato justo?",
                (
                    _option("ataque", "Ustedes siempre discriminan y son malas personas.", "Etiquetar a todo el grupo puede cerrar la conversación y alejarla del hecho concreto."),
                    _option("hecho", "Quisiera que revisemos su propuesta por el contenido y que pueda terminar de explicarla.", "La frase devuelve la participación y se centra en una acción observable.", recommended=True),
                    _option("silencio", "Mejor no digamos nada para que ella no se sienta incómoda.", "El silencio puede dejar sola a la persona. También puedes acercarte después si intervenir no es seguro."),
                ),
            ),
            _item_activity(
                "safety_plan",
                "Puzzle: devuelve control sin exponer la identidad",
                "Ordena una intervención centrada en hechos, consentimiento y apoyo.",
                "Cuando un prejuicio limita la participación o expone información personal, el daño no depende de que puedas demostrar la intención. Esta secuencia permite reconocer el hecho y apoyar sin decidir por otra persona.",
                "Ordena los pasos desde la primera acción hasta la última:",
                (
                    _item("hechos", "Observa la conducta y su efecto.", "Describe palabras, decisiones y oportunidades perdidas sin adivinar intenciones.", "observe"),
                    _item("privado", "Habla en privado con la persona.", "Escucha sin pedirle que justifique su identidad o cuente más de lo que desea.", "chat"),
                    _item("acompanamiento", "Pregunta qué apoyo quiere recibir.", "Acompañar no significa decidir ni revelar información por ella.", "support"),
                    _item("canal", "Consulta el canal que la persona elija.", "Puede pedir información primero, sin presentar inmediatamente una queja formal.", "compass"),
                ),
                "Construiste una respuesta que reconoce el trato desigual y mantiene el control en la persona.",
                privacy_note="No registres aquí diagnósticos, identidad, orientación, origen ni otros datos sensibles.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué permite observar una diferencia de trato?", ("Comparar situaciones semejantes y sus consecuencias", "Adivinar la intención", "Contar cuántas personas estaban presentes"), 0),
            _quiz("¿Cómo se apoya sin quitar control?", ("Publicando la situación", "Preguntando qué necesita y respetando su decisión", "Presentando datos sin permiso"), 1),
            _quiz("¿Qué frase se centra en hechos?", ("Todos ustedes son iguales", "Seguramente fue una broma", "Revisemos la propuesta por su contenido y permitamos que termine"), 2),
            *COMMON_QUIZ,
        ),
    },
    {
        "slug": "fundamentos-preventivos",
        "title": "Autocuidado y Prevención Digital",
        "description": "Reconoce intentos de engaño y fortalece privacidad, accesos y redes de apoyo antes de una situación difícil.",
        "duration": 44,
        "learning_items": (
            _video(
                "Video Ecuador: reconoce un intento de phishing",
                "Identifica cómo un mensaje intenta obtener contraseñas, datos personales o información confidencial.",
                "El video del Ministerio de Educación del Ecuador abre la unidad con señales concretas de phishing. Después analizarás remitente, urgencia, enlaces y solicitudes de datos antes de tomar una decisión.",
                "https://recursos.educacion.gob.ec/wp-content/uploads/Eugenia/Conocer/PHISHING-CONOCER.mp4",
                "https://recursos.educacion.gob.ec/red/phishing/",
            ),
            _guided(
                "Señales de un mensaje que necesita revisión",
                "Observa tres elementos antes de abrir un enlace o entregar información.",
                "Un mensaje puede usar el nombre de una institución conocida y aun así ser falso. Detenerte unos segundos permite revisar la dirección real, la urgencia y lo que solicita.",
                (
                    {"title": "Remitente real", "body": "Revisa la dirección completa y no solo el nombre que aparece en pantalla."},
                    {"title": "Urgencia o amenaza", "body": "Los mensajes falsos suelen presionar para actuar antes de comprobar la información."},
                    {"title": "Solicitud de datos", "body": "Una contraseña o código de verificación no debe entregarse mediante enlaces recibidos por mensaje."},
                ),
            ),
            _choice(
                "decision",
                "Comprueba antes de ingresar",
                "Elige una respuesta que evita actuar bajo presión.",
                "No necesitas abrir el enlace para saber si un aviso es verdadero. Puedes entrar por la aplicación oficial o escribir manualmente la dirección que ya conoces.",
                "Recibes un mensaje que anuncia el bloqueo inmediato de tu cuenta universitaria y pide iniciar sesión desde un enlace. ¿Qué haces?",
                (
                    _option("abrir-enlace", "Abrir el enlace y revisar si la página parece conocida.", "Una copia puede parecer auténtica. Abrirla y escribir datos aumenta el riesgo."),
                    _option("canal-oficial", "No usar el enlace; entrar por el portal oficial conocido y consultar soporte si continúa la duda.", "Esta opción separa la comprobación del mensaje recibido y evita entregar credenciales.", recommended=True),
                    _option("reenviar", "Reenviar el mensaje al grupo para que otras personas prueben primero.", "Reenviarlo amplía un posible engaño y expone a más personas."),
                ),
            ),
            _video(
                "Video Ecuador: prevén el phishing",
                "Convierte las señales anteriores en una rutina de protección para tus cuentas.",
                "El segundo video presenta medidas preventivas. A continuación revisarás privacidad y accesos, practicarás una negativa segura y ordenarás una red de respuesta para actuar sin compartir credenciales.",
                "https://recursos.educacion.gob.ec/wp-content/uploads/Eugenia/Prevenir/PHISHING_PREVENIR.mp4",
                "https://recursos.educacion.gob.ec/red/phishing-prevenir/",
            ),
            _item_activity(
                "matching",
                "Revisión preventiva de bienestar digital",
                "Comprueba configuraciones antes de necesitarlas.",
                "Realiza la revisión en tus propias aplicaciones. Esta plataforma no solicita credenciales ni acceso a tus cuentas.",
                "Lee cada acción y márcala cuando sepas dónde realizarla:",
                (
                    _item("privacidad", "Revisar quién puede ver y compartir mis publicaciones.", "Limitar la audiencia reduce exposiciones no deseadas.", "lock"),
                    _item("etiquetas", "Elegir quién puede etiquetarme o mencionarme.", "Revisar etiquetas antes de publicarlas mantiene mayor control.", "tag"),
                    _item("segundo-factor", "Activar un segundo factor de autenticación.", "Añade una barrera aunque alguien conozca tu contraseña.", "key"),
                    _item("sesiones", "Saber dónde revisar y cerrar sesiones abiertas.", "Permite responder rápido si un dispositivo se pierde o un acceso parece extraño.", "sessions"),
                ),
                "Completaste una revisión preventiva sin compartir datos de tus cuentas.",
            ),
            _choice(
                "practice",
                "Practica decir que no",
                "Elige una respuesta breve y clara.",
                "No necesitas dar una explicación extensa para poner un límite. Puedes repetirlo, cambiar de canal o pedir apoyo.",
                "Un compañero pide compartir una captura privada en el grupo. ¿Qué responderías?",
                (
                    _option("ceder", "Está bien, pero bórrenla después.", "Una vez enviada pueden existir nuevas copias y perderse el control."),
                    _option("limite", "No tengo permiso para compartirla. Podemos explicar el tema sin publicar la captura.", "Marca el límite y ofrece una alternativa que no expone a nadie.", recommended=True),
                    _option("ataque", "Si insistes, publicaré algo tuyo.", "Responder con otra amenaza crea un nuevo riesgo."),
                ),
            ),
            _item_activity(
                "safety_plan",
                "Puzzle: prepara una red antes de necesitarla",
                "Ordena acciones preventivas desde el cuidado cotidiano hasta la urgencia.",
                "Reconocer límites y preparar apoyos antes de una situación difícil reduce la presión de decidir cuando hay miedo o confusión.",
                "Ordena los pasos desde la preparación cotidiana hasta una emergencia:",
                (
                    _item("privacidad", "Revisa privacidad, accesos y permisos.", "Prevenir incluye controlar quién ve contenido y proteger las cuentas.", "lock"),
                    _item("persona", "Identifica una persona de confianza.", "Puede escuchar, acompañar o ayudarte a ordenar opciones.", "support"),
                    _item("universidad", "Conoce el servicio de orientación universitario.", "Puedes consultar cómo funciona antes de necesitarlo.", "university"),
                    _item("emergencia", "Ante peligro inmediato, usa el canal de emergencia.", "En Ecuador, el número único de emergencias es 9-1-1.", "emergency"),
                ),
                "Ordenaste una red gradual: prevención, confianza, orientación y respuesta urgente.",
                privacy_note="Mantén nombres, teléfonos personales y detalles sensibles fuera de la plataforma.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué conviene hacer con un enlace que exige iniciar sesión con urgencia?", ("Abrirlo para comprobar su diseño", "Entrar por el portal oficial conocido sin usar el enlace", "Reenviarlo para conseguir opiniones"), 1),
            _quiz("¿Qué dato nunca se debe entregar por un enlace recibido en un mensaje?", ("La hora de una clase", "El nombre de una materia", "Una contraseña o código de verificación"), 2),
            _quiz("¿Qué configuración protege una cuenta aunque se conozca la contraseña?", ("El segundo factor de autenticación", "Las etiquetas automáticas", "Una cuenta pública"), 0),
            *COMMON_QUIZ,
        ),
    },
)
