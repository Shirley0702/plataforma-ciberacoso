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
    asset_slug,
    title,
    summary,
    content,
    duration=8,
):
    asset_root = "/assets/course-videos/narrative"
    return {
        "title": title,
        "summary": summary,
        "content": content,
        "duration": duration,
        "interaction_type": "video",
        "interaction_prompt": "Mira el video completo antes de continuar con las actividades del módulo.",
        "interaction_config": {
            "video_url": f"{asset_root}/videos/{asset_slug}.mp4",
            "poster_url": f"{asset_root}/posters/{asset_slug}.jpg",
            "video_title": title,
            "source_label": "Producción original CiberSegura",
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


def _classification(
    title,
    summary,
    content,
    prompt,
    categories,
    items,
    completion_feedback,
    duration=6,
):
    return {
        "title": title,
        "summary": summary,
        "content": content,
        "duration": duration,
        "interaction_type": "classification",
        "interaction_prompt": prompt,
        "interaction_config": {
            "categories": categories,
            "items": items,
            "completion_feedback": completion_feedback,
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


def _category(category_id, label, description):
    return {"id": category_id, "label": label, "description": description}


def _item(item_id, label, detail, visual="", category="", recommended=None):
    item = {"id": item_id, "label": label, "detail": detail}
    if visual:
        item["visual"] = visual
    if category:
        item["category"] = category
    if recommended is not None:
        item["recommended"] = recommended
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
        "duration": 67,
        "learning_items": (
            _video(
                "autoridad-limites-narrativo",
                "Cuando una corrección deja de enseñar",
                "Acompaña a Ana para distinguir una retroalimentación exigente de una conducta que usa la autoridad para humillar o presionar.",
                "La historia compara dos tutorías y enseña a observar criterios, posibilidad de preguntar, exposición pública, represalias e impacto antes de decidir cómo actuar.",
            ),
            _guided(
                "Compara las dos tutorías de Ana",
                "Reconstruye las pistas que separan una corrección exigente de un uso dañino de la autoridad.",
                "En el video, Ana recibe primero una retroalimentación centrada en la rúbrica y después una exposición pública centrada en su persona. Abre las pistas y compara qué cambia entre ambas escenas.",
                (
                    {"title": "Criterio verificable", "body": "La primera tutoría usa una rúbrica, muestra ejemplos y explica qué parte del proyecto debe mejorar."},
                    {"title": "Posibilidad de preguntar", "body": "Ana puede expresar una duda y recibe una explicación sin que la pregunta se convierta en una falta de respeto."},
                    {"title": "Exposición y presión", "body": "La segunda escena deja el trabajo, ridiculiza a Ana frente al grupo y utiliza la diferencia de poder para silenciarla."},
                ),
            ),
            _choice(
                "decision",
                "Ordena la primera decisión de Ana",
                "Compara tres caminos después de una exposición pública.",
                "El video muestra que Ana no necesita adivinar intenciones ni responder bajo presión. Puede observar hechos, registrar el impacto y conservar opciones.",
                "Después de la segunda tutoría, Ana evita participar y teme una represalia académica. ¿Qué primer camino conserva mejor sus opciones?",
                (
                    _option("responder-solo", "Volver a solas y exigir una explicación inmediatamente.", "Responder mientras existe presión puede aumentar el riesgo. Ana puede elegir primero un lugar seguro y compañía."),
                    _option("registrar-apoyo", "Anotar palabras, fecha, lugar e impacto; después hablar con alguien de confianza.", "Es el camino del video: separa hechos de interpretaciones, conserva contexto y evita afrontar la situación a solas.", recommended=True),
                    _option("publicar", "Publicar una captura para que el grupo decida quién tiene razón.", "La publicación expone información, puede perder contexto y no devuelve a Ana control sobre la decisión."),
                ),
            ),
            _item_activity(
                "matching",
                "Separa enseñanza de presión",
                "Conecta cada detalle de las tutorías con lo que permite reconocer.",
                "El video no propone decidir por el tono de voz ni por una sola palabra. Ana compara si existen criterios, preguntas, privacidad y libertad frente a una posible represalia.",
                "Conecta cada señal con su significado:",
                (
                    _item("rubrica", "La corrección se apoya en una rúbrica y ejemplos.", "Se centra en el trabajo y permite comprobar qué debe mejorarse.", "document"),
                    _item("preguntas", "Ana puede preguntar sin ser ridiculizada.", "Existe espacio para comprender, aclarar y aprender.", "chat"),
                    _item("publico", "La crítica cambia al plano personal frente al grupo.", "La exposición pública deja de enseñar y aumenta la presión.", "observe"),
                    _item("represalia", "Se insinúa que preguntar afectará oportunidades o notas.", "La diferencia de poder se utiliza para condicionar el silencio.", "flag"),
                ),
                "Relacionaste criterios observables sin adivinar intenciones ni etiquetar a una persona.",
            ),
            _choice(
                "practice",
                "Practica una respuesta que conserve opciones",
                "Elige una frase breve para salir de una conversación que ya no se siente segura.",
                "Ana no necesita resolver el problema en el mismo momento. Puede pedir tiempo, terminar la conversación y preparar una consulta acompañada.",
                "La tutoría se vuelve personal y Ana siente que no puede pensar con claridad. ¿Qué frase protege mejor su siguiente decisión?",
                (
                    _option("discutir", "No me iré hasta demostrar que usted está equivocado.", "Permanecer bajo presión puede cerrar opciones y aumentar el conflicto."),
                    _option("pausa", "Necesito revisar esta información con calma. Continuaré la conversación en otro momento y con acompañamiento.", "La frase establece una pausa, evita una confrontación inmediata y conserva el derecho a buscar apoyo.", recommended=True),
                    _option("aceptar", "Tiene razón en todo; no volveré a preguntar.", "Aceptar por temor no convierte la situación en segura ni permite aclarar criterios académicos."),
                ),
            ),
            _video(
                "autoridad-apoyo-narrativo",
                "Buscar apoyo sin perder el control de la decisión",
                "Aprende con Ana a alejarte de la presión, ordenar hechos y pedir orientación sin quedar obligado a denunciar ni entregar el control.",
                "La historia propone una ruta gradual: recuperar calma, conservar información de forma privada, preguntar por la confidencialidad y elegir acompañamiento.",
            ),
            _classification(
                "Clasifica antes de contar detalles",
                "Distingue las preguntas dirigidas al servicio de las decisiones que siguen perteneciendo a Ana.",
                "En el segundo video, Ana se informa antes de compartir datos. Preguntar por las reglas del canal no equivale a elegir inmediatamente un procedimiento.",
                "Coloca cada tarjeta en «Preguntar al servicio» o «Decidir personalmente»:",
                (
                    _category("servicio", "Preguntar al servicio", "Aclara reglas, registro y confidencialidad antes de compartir."),
                    _category("personal", "Decidir personalmente", "Son elecciones que Ana conserva después de informarse."),
                ),
                (
                    _item("confidencial", "Quién puede acceder a la conversación", "Aclara los límites de confidencialidad del canal.", "lock", "servicio"),
                    _item("registro", "Qué información queda registrada", "Permite conocer cómo se tratarán nombres, notas o documentos.", "document", "servicio"),
                    _item("camino", "Qué opción desea considerar", "Ana puede elegir orientación, acompañamiento u otro camino después de conocerlos.", "compass", "personal"),
                    _item("compania", "Con quién desea acudir", "Ana decide si quiere compañía y quién puede acompañarla sin imponer decisiones.", "support", "personal"),
                ),
                "Diferenciaste la información que debe ofrecer el servicio de las decisiones que siguen en manos de Ana.",
            ),
            _item_activity(
                "toolkit",
                "Construye el kit de apoyo de Ana",
                "Elige las herramientas que permiten buscar orientación sin entregar el control.",
                "Ana aprende que pedir orientación no equivale a denunciar. Primero recupera calma, ordena información y conoce las condiciones del canal antes de elegir.",
                "Selecciona únicamente las herramientas que pertenecen al kit de Ana:",
                (
                    _item("salir", "Alejarse de la presión", "Permite recuperar calma antes de tomar una decisión.", "pause", recommended=True),
                    _item("tres-partes", "Ordenar hechos, interpretación y necesidad", "Ayuda a preparar una consulta clara sin publicar información.", "document", recommended=True),
                    _item("confidencialidad", "Preguntar por confidencialidad y registro", "Permite conocer las reglas antes de compartir detalles sensibles.", "lock", recommended=True),
                    _item("companero", "Elegir a quien escuche sin imponer", "Mantiene la decisión en Ana y facilita preparar preguntas.", "support", recommended=True),
                    _item("publicar", "Publicar capturas para recibir opiniones", "Multiplica la exposición y deja la decisión en una audiencia desconocida.", "broadcast", recommended=False),
                ),
                "Construiste un kit que combina calma, hechos, información sobre el canal y acompañamiento elegido.",
            ),
            _choice(
                "completion",
                "Completa la regla de consulta de Ana",
                "Elige la pieza que completa una consulta informada y privada.",
                "En el video, Ana visita orientación para conocer el funcionamiento del servicio. Informarse es un paso válido y no debe obligarla a presentar inmediatamente una queja.",
                "¿Qué frase mantiene la decisión en Ana y protege su privacidad?",
                (
                    _option("entregar-control", "Cuente todo por mí y decida qué debo hacer.", "Buscar ayuda no requiere ceder todas las decisiones ni compartir más información de la necesaria."),
                    _option("consultar", "Antes de contar detalles, quisiera saber qué es confidencial, qué se registra y qué opciones tengo.", "La frase aplica exactamente la enseñanza del video: conocer el canal antes de elegir el siguiente paso.", recommended=True),
                    _option("confrontar", "Llame ahora mismo a la otra persona para resolverlo frente a mí.", "Una confrontación inesperada puede aumentar la presión y quitarle a Ana control sobre el momento y las condiciones."),
                ),
            ),
            _item_activity(
                "safety_plan",
                "Puzzle: busca apoyo sin perder el control",
                "Reconstruye la ruta gradual que sigue Ana en el segundo video.",
                "La secuencia no obliga a denunciar ni a confrontar. Cada paso prepara una decisión más informada y segura.",
                "Ordena la ruta de Ana desde la presión inicial hasta una consulta acompañada:",
                (
                    _item("pausa", "Salir de la presión y recuperar calma.", "Ana puede terminar la conversación e ir a un lugar seguro antes de responder.", "pause"),
                    _item("evidencia", "Ordenar hechos y conservar información completa.", "Registra fecha, palabras y contexto en privado, sin publicar ni editar el material.", "document"),
                    _item("preguntas", "Preguntar por confidencialidad, registro y opciones.", "Conocer el funcionamiento del canal permite decidir cuánto compartir.", "compass"),
                    _item("persona", "Elegir acompañamiento y el canal más seguro.", "Ana conserva la decisión y puede acudir con una persona de confianza.", "support"),
                ),
                "Reconstruiste la ruta del video: calma, hechos, información sobre el canal y acompañamiento elegido.",
                privacy_note="No guardes aquí nombres, capturas ni información personal.",
            ),
        ),
        "quiz": (
            _quiz("En la historia de Ana, ¿qué distingue la primera tutoría de la segunda?", ("Usa criterios y permite preguntas", "Ocurre dentro de la universidad", "Incluye una calificación"), 0),
            _quiz("Antes de contar detalles en orientación, ¿qué enseña el segundo video?", ("Publicar primero la evidencia", "Preguntar por confidencialidad, registro y opciones", "Solicitar una confrontación inmediata"), 1),
            _quiz("¿Qué secuencia conserva mejor el control de Ana?", ("Responder, publicar y borrar", "Ignorar, confrontar y retirarse", "Recuperar calma, ordenar hechos, conocer el canal y elegir apoyo"), 2),
            *COMMON_QUIZ,
        ),
    },
    {
        "slug": "acoso-horizontal",
        "title": "Convivencia y Presión entre Pares",
        "description": "Practica límites, apoyo entre compañeros y respuestas seguras ante exclusión o presión grupal.",
        "duration": 67,
        "learning_items": (
            _video(
                "pares-presion-narrativo",
                "Del desacuerdo puntual a la presión repetida",
                "Acompaña a Mateo para reconocer cuándo una diferencia entre compañeros se convierte en exclusión, presión o castigo por poner límites.",
                "La historia enseña a revisar repetición, poder dentro del grupo, consentimiento e impacto, sin asumir que toda discusión es igual.",
            ),
            _guided(
                "Reconstruye el cambio en el grupo de Mateo",
                "Distingue una diferencia puntual de una presión que se repite y castiga los límites.",
                "El primer video no clasifica una situación por una sola escena. Compara el espacio para responder, la repetición y el poder que aparece cuando el grupo controla información o pertenencia.",
                (
                    {"title": "Espacio para responder", "body": "En un desacuerdo puntual, Mateo puede explicar su posición, pedir tiempo y negociar sin ser castigado."},
                    {"title": "Repetición y exclusión", "body": "El patrón aparece cuando el grupo deja de avisarle, elimina sus aportes y dirige las mismas bromas contra él durante semanas."},
                    {"title": "Poder y consentimiento", "body": "Controlar el chat, el acceso al equipo o la información convierte un supuesto sí en presión cuando negarse implica quedar fuera."},
                ),
            ),
            _choice(
                "decision",
                "Elige el siguiente paso de Mateo",
                "Compara tres caminos cuando una broma ya se repite y afecta la participación.",
                "Mateo observa que evita clases y recibe menos información del proyecto. El video enseña a revisar seguridad, objetivo y apoyo antes de confrontar al grupo.",
                "El grupo vuelve a compartir una imagen de Mateo y amenaza con excluirlo si pide que se detenga. ¿Qué camino protege mejor sus opciones?",
                (
                    _option("aceptar", "Aceptar para no perder su lugar en el grupo.", "Aceptar bajo amenaza de exclusión no es una elección libre y permite que el patrón continúe."),
                    _option("evaluar-apoyo", "No reenviar, guardar el contexto y decidir con una persona de confianza si pondrá un límite o buscará orientación.", "Aplica las tres preguntas del video: seguridad, objetivo y apoyo disponible.", recommended=True),
                    _option("contraatacar", "Publicar información privada del grupo para equilibrar la situación.", "El contraataque crea otra exposición, aumenta el riesgo y no recupera la participación de Mateo."),
                ),
            ),
            _item_activity(
                "matching",
                "Las cuatro claves del patrón",
                "Relaciona repetición, poder, consentimiento e impacto con las escenas del primer video.",
                "Mateo evita clasificar cualquier conflicto como presión. Reúne cuatro piezas y observa cómo cambian su capacidad de decidir y participar.",
                "Conecta cada escena con la clave que permite interpretarla:",
                (
                    _item("repeticion", "La misma broma y exclusión aparecen durante varias semanas.", "La repetición convierte un hecho aislado en un patrón que debe observarse completo.", "repeat"),
                    _item("poder", "El grupo controla el chat, las tareas y la información del proyecto.", "Quien controla recursos o pertenencia puede reducir la capacidad de respuesta de otra persona.", "sessions"),
                    _item("consentimiento", "Decir que sí evita quedar fuera, pero Mateo no puede negarse sin castigo.", "Una elección bajo amenaza de exclusión no es libre.", "lock"),
                    _item("impacto", "Mateo deja de participar y pierde información necesaria.", "El efecto observable ayuda a decidir que la situación necesita apoyo, aunque otras personas la minimicen.", "observe"),
                ),
                "Completaste el mapa del video usando hechos observables y no suposiciones sobre el grupo.",
            ),
            _choice(
                "practice",
                "Ensaya un límite breve y seguro",
                "Elige una respuesta que nombre la conducta sin iniciar una confrontación innecesaria.",
                "El primer video propone revisar seguridad y apoyo antes de poner un límite. Cuando existe un espacio seguro, una frase concreta puede dejar clara la petición sin discutir intenciones.",
                "En un chat académico vuelven a publicar una imagen de Mateo. ¿Qué mensaje establece un límite claro?",
                (
                    _option("ataque", "Ustedes son personas horribles y publicaré todo lo que sé del grupo.", "El ataque aumenta la exposición y desplaza la conversación hacia una amenaza mutua."),
                    _option("limite", "No autorizo que compartan esa imagen. Detengan el reenvío y eliminen las copias que controlan.", "Describe la conducta, retira el permiso y pide una acción concreta sin revelar información adicional.", recommended=True),
                    _option("broma", "Está bien, sigan; no quiero parecer exagerado.", "Aceptar para evitar el castigo social no protege el límite ni detiene el patrón."),
                ),
            ),
            _video(
                "pares-apoyo-narrativo",
                "Acompañar a una persona sin exponerla",
                "Aprende con Mateo a acercarte en privado, escuchar sin investigar y ofrecer opciones sin hablar ni decidir por otra persona.",
                "La historia muestra cómo detener la difusión, proteger la privacidad, preguntar qué apoyo desea la persona y reconocer cuándo hace falta ayuda inmediata.",
            ),
            _classification(
                "Clasifica apoyo y control",
                "Distingue las acciones que devuelven control de las que deciden por otra persona.",
                "El segundo video enseña que acompañar significa ofrecer opciones y escuchar la respuesta, no investigar ni asumir el siguiente paso.",
                "Coloca cada tarjeta en «Devuelve control» o «Quita control»:",
                (
                    _category("devuelve", "Devuelve control", "Respeta privacidad, silencio y decisiones de la persona."),
                    _category("quita", "Quita control", "Expone, interroga o actúa sin consultar."),
                ),
                (
                    _item("escuchar", "Escuchar sin exigir un relato", "La persona decide si desea hablar ahora, después o no hacerlo.", "chat", "devuelve"),
                    _item("opciones", "Ofrecer información, compañía o espacio", "Presenta alternativas concretas y espera la elección.", "support", "devuelve"),
                    _item("reenviar", "Reenviar la imagen para pedir opiniones", "Crea nuevas copias y amplía la exposición.", "broadcast", "quita"),
                    _item("reportar", "Reportar sin consultar cuando no existe peligro inmediato", "Obliga a afrontar consecuencias que la persona no eligió.", "report", "quita"),
                ),
                "Diferenciaste el acompañamiento que devuelve control de las acciones que invaden o exponen.",
            ),
            _item_activity(
                "toolkit",
                "Construye el kit de acompañamiento de Mateo",
                "Elige herramientas que protegen privacidad y respetan la decisión de la persona.",
                "El segundo video cambia la pregunta de «¿cómo resuelvo esto?» por «¿cómo devuelvo control sin multiplicar la exposición?». Mateo se acerca sin investigar ni decidir por su compañera.",
                "Selecciona únicamente las herramientas que pertenecen al kit de Mateo:",
                (
                    _item("no-reenviar", "Detener el reenvío", "Evita crear nuevas copias aunque la intención sea pedir opiniones.", "stop", recommended=True),
                    _item("acercarse", "Acercarse en privado", "Ofrece apoyo sin convertir la conversación en un interrogatorio.", "chat", recommended=True),
                    _item("preguntar", "Preguntar qué apoyo desea", "Permite elegir entre escucha, información, compañía o espacio.", "help", recommended=True),
                    _item("acompanar", "Estar presente sin hablar por la persona", "Acompaña el paso elegido y conserva su protagonismo.", "support", recommended=True),
                    _item("investigar", "Pedir al grupo todos los detalles", "Transforma el apoyo en una investigación y aumenta la circulación de información.", "observe", recommended=False),
                ),
                "Construiste un kit para detener la difusión, acercarte en privado, preguntar y acompañar sin imponer.",
            ),
            _choice(
                "completion",
                "Completa la regla de acercamiento de Mateo",
                "Elige la pieza que ofrece apoyo sin invadir ni investigar.",
                "En el video, Mateo espera un momento tranquilo y evita preguntas que trasladen responsabilidad. La persona no tiene que contar nada para recibir respeto.",
                "¿Qué frase aplica mejor esa enseñanza?",
                (
                    _option("interrogar", "Cuéntame exactamente qué hiciste para que el grupo reaccionara así.", "La pregunta suena a interrogatorio y puede trasladar responsabilidad a la persona afectada."),
                    _option("disponible", "Vi algo que me preocupó. No tienes que contarme nada, pero puedo acompañarte si lo deseas.", "Es la frase del video: describe la preocupación, respeta el silencio y ofrece compañía.", recommended=True),
                    _option("decidir", "Ya decidí reportarlo y hablaré por ti para que no tengas que hacerlo.", "Actuar sin consultar puede quitar control y obligar a la persona a afrontar consecuencias que no eligió."),
                ),
            ),
            _item_activity(
                "safety_plan",
                "Puzzle: acompaña sin convertirte en investigador",
                "Ordena la ruta que Mateo aprende en el segundo video.",
                "La secuencia comienza cortando la difusión y termina con el apoyo que la persona decida. Solo una emergencia inmediata justifica buscar ayuda urgente sin esperar.",
                "Ordena la ruta de acompañamiento:",
                (
                    _item("cortar", "Detener el reenvío y no multiplicar la exposición.", "La ayuda comienza por no crear nuevas copias ni rumores.", "stop"),
                    _item("privado", "Acercarse en privado y escuchar sin interrogar.", "Mateo ofrece presencia y deja que la persona decida cuánto contar.", "chat"),
                    _item("preguntar", "Preguntar si necesita escucha, información, compañía o espacio.", "Nombrar opciones concretas evita imponer una única forma de ayuda.", "help"),
                    _item("acompanar", "Acompañar el siguiente paso que la persona elija.", "Puede estar presente sin hablar por ella ni prometer un resultado.", "compass"),
                ),
                "Reconstruiste la ruta del video: detener, acercarse, preguntar y acompañar sin quitar protagonismo.",
                privacy_note="Los nombres de tus contactos deben permanecer fuera de esta plataforma.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué cuatro elementos usa Mateo para reconocer presión repetida?", ("Popularidad, notas, edad y horario", "Repetición, poder, consentimiento e impacto", "Cantidad de mensajes, lugar y duración"), 1),
            _quiz("¿Cómo comienza el acompañamiento del segundo video?", ("Sin reenviar y acercándose en privado", "Publicando una denuncia", "Interrogando al grupo"), 0),
            _quiz("¿Qué mantiene el control en la persona acompañada?", ("Resolver todo sin consultarle", "Prometer que nadie lo sabrá", "Preguntar qué apoyo desea y respetar su decisión"), 2),
            *COMMON_QUIZ,
        ),
    },
    {
        "slug": "acoso-tecnologico",
        "title": "Bienestar y Seguridad Digital",
        "description": "Recupera control sobre contenido, cuentas y evidencia sin aumentar la difusión.",
        "duration": 67,
        "learning_items": (
            _video(
                "digital-consentimiento-narrativo",
                "Antes de compartir: consentimiento y alcance digital",
                "Acompaña a Killa para comprender que recibir una foto, captura o contraseña no autoriza a usarla ni compartirla.",
                "La historia enseña que el consentimiento digital debe ser claro, específico, libre y reversible, y que cada reenvío crea una audiencia nueva.",
            ),
            _guided(
                "La regla de tres preguntas de Killa",
                "Descubre qué debe comprobarse antes de compartir cualquier contenido.",
                "El primer video muestra que recibir una foto o captura no concede permiso universal. Killa se detiene y revisa consentimiento, audiencia y posibilidad de retirar la autorización.",
                (
                    {"title": "¿Tengo permiso claro?", "body": "El silencio, la falta de respuesta o aceptar una fotografía no equivalen a autorizar su publicación o reenvío."},
                    {"title": "¿Incluye esta audiencia?", "body": "Un permiso para un chat o propósito concreto no se extiende automáticamente a otras plataformas y personas."},
                    {"title": "¿Puede retirarse?", "body": "El consentimiento es reversible. Cambiar de opinión obliga a detener nuevas publicaciones y retirar lo que todavía controlas."},
                ),
            ),
            _choice(
                "decision",
                "Decide antes de reenviar",
                "Aplica las preguntas del video a una fotografía del grupo.",
                "Killa aprende que una copia puede salir del grupo original y que ocultar un nombre no siempre protege la identidad. La ausencia de un no tampoco significa permiso.",
                "Recibes una fotografía de una reunión universitaria y quieres publicarla en otra red. ¿Qué haces primero?",
                (
                    _option("publicar", "Publicarla porque nadie dijo expresamente que no.", "El silencio no sustituye un sí claro y específico para esa audiencia."),
                    _option("preguntar", "Preguntar a las personas identificables si aceptan esa publicación y respetar cualquier cambio de opinión.", "Aplica consentimiento específico, libre y reversible antes de crear una nueva copia.", recommended=True),
                    _option("ocultar-nombre", "Tapar un nombre y publicarla sin consultar.", "El lugar, el rostro, el horario u otros detalles todavía pueden identificar a una persona."),
                ),
            ),
            _item_activity(
                "matching",
                "El mapa del consentimiento digital",
                "Conecta cada condición del permiso con una escena del primer video.",
                "Killa aprende que un sí solo sirve para el contenido, la audiencia y el momento acordados. El permiso puede retirarse y no viaja automáticamente con cada copia.",
                "Relaciona cada situación con la condición que debe comprobarse:",
                (
                    _item("claro", "La persona responde de forma expresa antes de publicar.", "El permiso no se deduce del silencio ni de haber enviado originalmente el archivo.", "check"),
                    _item("especifico", "La autorización indica contenido, propósito y audiencia.", "Aceptar un chat privado no equivale a permitir una publicación abierta.", "target"),
                    _item("libre", "Negarse no provoca castigo, presión ni pérdida de una oportunidad.", "Un sí obtenido por miedo o insistencia no refleja una decisión libre.", "boundary"),
                    _item("reversible", "La persona puede cambiar de opinión y detener nuevas copias.", "Retirar el permiso obliga a eliminar lo que todavía controlas y dejar de compartir.", "repeat"),
                ),
                "Completaste las cuatro condiciones del consentimiento digital que aparecen en el video.",
            ),
            _choice(
                "practice",
                "Responde cuando se retira el permiso",
                "Elige la acción que respeta un cambio de decisión sin discutirlo.",
                "El video explica que una autorización anterior no es permanente. Killa detiene nuevas publicaciones y actúa sobre las copias que todavía controla.",
                "Una persona que aceptó una publicación ayer pide retirarla hoy. ¿Qué haces?",
                (
                    _option("conservar", "Mantenerla porque ya había dado permiso y la publicación recibió reacciones.", "Las reacciones no vuelven permanente una autorización que fue retirada."),
                    _option("retirar", "Retirar la publicación que controlas, detener nuevos envíos y confirmar que respetarás el cambio.", "Aplica el carácter reversible del consentimiento sin exigir una justificación.", recommended=True),
                    _option("negociar", "Pedir que explique públicamente por qué cambió de opinión antes de retirarla.", "La privacidad no depende de convencer a una audiencia ni de exponer el motivo del cambio."),
                ),
            ),
            _video(
                "digital-control-narrativo",
                "Recuperar el control después de un incidente digital",
                "Aprende con Killa a actuar en un orden seguro cuando aparece un acceso desconocido, una cuenta comprometida o una amenaza digital.",
                "La historia explica cómo proteger primero el correo, cerrar sesiones, activar un segundo factor, conservar evidencia, reportar y pedir apoyo.",
            ),
            _classification(
                "Clasifica las puertas de una cuenta",
                "Distingue las acciones que cierran accesos de las que recuperan capacidad de respuesta.",
                "Recuperar el acceso no termina al crear una nueva clave. Killa cierra puertas abiertas y prepara vías confiables para responder si vuelve a ocurrir.",
                "Coloca cada tarjeta en «Cerrar accesos» o «Preparar recuperación»:",
                (
                    _category("cerrar", "Cerrar accesos", "Expulsa entradas desconocidas y retira permisos que no corresponden."),
                    _category("recuperar", "Preparar recuperación", "Asegura que la persona pueda volver a entrar y pedir ayuda oficial."),
                ),
                (
                    _item("sesiones", "Cerrar sesiones desconocidas", "Revisa dispositivos y termina accesos que no reconoce.", "sessions", "cerrar"),
                    _item("aplicaciones", "Retirar aplicaciones conectadas", "Elimina permisos innecesarios que podrían mantener acceso.", "stop", "cerrar"),
                    _item("datos", "Actualizar correo y teléfono de recuperación", "Conserva vías propias y elimina datos agregados por otra persona.", "key", "recuperar"),
                    _item("respaldo", "Guardar códigos de respaldo por separado", "Permite recuperar la cuenta aunque el dispositivo principal no esté disponible.", "document", "recuperar"),
                ),
                "Clasificaste las acciones que cierran el incidente y las que preparan una recuperación futura.",
            ),
            _item_activity(
                "toolkit",
                "Construye el kit de recuperación de Killa",
                "Elige las herramientas necesarias para recuperar una cuenta sin entregar credenciales.",
                "Cuando aparece un acceso desconocido, el orden importa. Killa utiliza un dispositivo confiable, protege la cuenta que recupera las demás y conserva evidencia sin seguir difundiendo el incidente.",
                "Selecciona únicamente las herramientas que pertenecen al kit de recuperación:",
                (
                    _item("correo", "Proteger primero el correo principal", "Permite restablecer otras cuentas desde una base segura.", "key", recommended=True),
                    _item("sesiones", "Cerrar sesiones y revisar recuperación", "Elimina accesos y datos desconocidos que una clave nueva podría no cerrar.", "sessions", recommended=True),
                    _item("evidencia", "Guardar alertas y fechas", "Conserva contexto completo para soporte sin difundirlo.", "document", recommended=True),
                    _item("apoyo", "Usar soporte oficial", "Recupera la cuenta mediante un canal comprobable.", "support", recommended=True),
                    _item("enlace", "Responder al enlace recibido en la alerta", "Una alerta falsa puede conducir a una página que robe la nueva contraseña.", "broadcast", recommended=False),
                ),
                "Construiste un kit con acceso confiable, cierre de sesiones, evidencia privada y soporte oficial.",
            ),
            _choice(
                "completion",
                "Completa la regla para avisar a los contactos",
                "Elige la pieza que protege a tus contactos sin compartir datos sensibles.",
                "En el video, Killa avisa desde un canal recuperado que su cuenta fue utilizada y pide no abrir mensajes recientes. No necesita explicar cada detalle del incidente.",
                "¿Qué mensaje aplica mejor esa enseñanza?",
                (
                    _option("credenciales", "Mi cuenta falló; les enviaré mi nueva contraseña para demostrar que ya funciona.", "Una contraseña nunca debe compartirse para demostrar que una cuenta fue recuperada."),
                    _option("aviso", "Mi cuenta fue utilizada sin permiso. No abras enlaces ni respondas solicitudes recientes; ya estoy usando el soporte oficial.", "Advierte del riesgo, limita el mensaje a hechos y dirige la recuperación a un canal conocido.", recommended=True),
                    _option("silencio", "No avisaré para evitar que alguien note el incidente.", "El silencio puede dejar a los contactos expuestos a enlaces o solicitudes enviados desde la cuenta."),
                ),
            ),
            _item_activity(
                "safety_plan",
                "Puzzle: recupera una cuenta en el orden correcto",
                "Reconstruye la secuencia de Killa después de una alerta desconocida.",
                "El video advierte que no conviene recuperar una cuenta desde un equipo sospechoso ni mediante enlaces enviados por desconocidos.",
                "Ordena la respuesta desde la primera acción:",
                (
                    _item("acceso", "Usar un dispositivo confiable y proteger el correo principal.", "Cambia la clave desde la dirección oficial, no desde el enlace de una alerta sospechosa.", "lock"),
                    _item("sesiones", "Cerrar sesiones, revisar recuperación y activar un segundo factor.", "Elimina accesos y datos desconocidos antes de considerar terminada la recuperación.", "report"),
                    _item("copia", "Conservar evidencia y avisar a los contactos.", "Guarda alertas completas y advierte que no abran solicitudes recientes.", "document"),
                    _item("apoyo", "Usar soporte oficial y pedir acompañamiento.", "Un canal legítimo atiende el incidente y una persona de confianza ayuda a seguir los pasos con calma.", "support"),
                ),
                "Reconstruiste la secuencia del video: acceso confiable, cierre de puertas, evidencia y apoyo oficial.",
                privacy_note="Nunca escribas aquí contraseñas, usuarios, enlaces privados ni el contenido recibido.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué tres preguntas usa Killa antes de compartir?", ("Permiso, audiencia y posibilidad de retirarlo", "Cantidad de reacciones, hora y plataforma", "Calidad, tamaño y formato"), 0),
            _quiz("Al recuperar una cuenta, ¿qué conviene proteger primero?", ("La foto de perfil", "El correo principal usado para recuperar otras cuentas", "La lista pública de contactos"), 1),
            _quiz("¿Qué completa una recuperación segura?", ("Solo cambiar la contraseña", "Pedir la clave a una amistad", "Cerrar sesiones, revisar datos de recuperación y activar un segundo factor"), 2),
            *COMMON_QUIZ,
        ),
    },
    {
        "slug": "acoso-vulnerabilidad",
        "title": "Respeto a la Diversidad e Identidad",
        "description": "Practica cómo responder a prejuicios, proteger la privacidad y buscar un trato digno.",
        "duration": 67,
        "learning_items": (
            _video(
                "diversidad-derechos-narrativo",
                "Diferencias con los mismos derechos",
                "Acompaña a Sam para reconocer barreras, estereotipos y diferencias de participación sin convertir una identidad en una suposición.",
                "La historia muestra que igualdad no siempre significa dar exactamente lo mismo: también implica accesibilidad, privacidad, turnos y oportunidades reales.",
            ),
            _guided(
                "Barreras que Sam encuentra en el campus",
                "Reconoce cuándo dar lo mismo no garantiza los mismos derechos ni una participación real.",
                "El primer video muestra reuniones inaccesibles, suposiciones sobre capacidades e interrupciones repetidas. Abre cada pista y relaciona la diferencia con una barrera concreta.",
                (
                    {"title": "Acceso real", "body": "Dar el mismo archivo no basta si no funciona con lector de pantalla; los apoyos distintos pueden permitir el mismo derecho."},
                    {"title": "Identidad sin suposiciones", "body": "La forma de vestir, el origen o una discapacidad no predicen qué tarea, nombre o apoyo prefiere una persona."},
                    {"title": "Participación distribuida", "body": "Interrumpir siempre a Sam o reconocer la misma idea solo cuando otra persona la repite también crea una barrera."},
                ),
            ),
            _choice(
                "decision",
                "Corrige una barrera sin etiquetar a nadie",
                "Aplica la enseñanza de hablar de la conducta y no de lo que una persona es.",
                "Sam observa que describir hechos concretos permite corregir una barrera sin convertir la conversación en una pelea sobre intenciones.",
                "En una reunión interrumpen tres veces a Sam y otra persona recibe crédito al repetir su propuesta. ¿Qué harías?",
                (
                    _option("etiquetar", "Decir que todo el grupo es intolerante y terminar la reunión.", "Etiquetar personas aleja la atención de las interrupciones y de la oportunidad que debe repararse."),
                    _option("devolver-idea", "Señalar que Sam no había terminado, devolverle el turno y reconocer que la propuesta era suya.", "Describe hechos observables y repara participación y crédito sin revelar información privada.", recommended=True),
                    _option("explicar-identidad", "Contar información privada de Sam para demostrar por qué fue injusto.", "La privacidad no se sacrifica para ganar una discusión; esa información sigue perteneciendo a Sam."),
                ),
            ),
            _item_activity(
                "matching",
                "De la barrera al ajuste concreto",
                "Conecta cada barrera del primer video con una respuesta que devuelve participación.",
                "Sam no necesita demostrar una identidad para pedir acceso. El video centra la respuesta en el formato, el turno, el crédito y la oportunidad que deben corregirse.",
                "Relaciona cada barrera con el ajuste correspondiente:",
                (
                    _item("formato", "Un documento no funciona con tecnología de apoyo.", "Entregar un formato accesible permite usar el mismo contenido con autonomía.", "document"),
                    _item("interrupcion", "Sam pierde el turno varias veces durante la reunión.", "Moderación de turnos y tiempo para terminar devuelven participación real.", "chat"),
                    _item("credito", "Otra persona recibe reconocimiento por una idea de Sam.", "Nombrar la autoría devuelve crédito sin revelar información personal.", "opportunity"),
                    _item("suposicion", "Asignan una tarea basándose en apariencia, origen o discapacidad.", "Preguntar preferencias evita convertir una identidad en una limitación asumida.", "person"),
                ),
                "Relacionaste barreras con ajustes concretos sin pedir datos privados ni etiquetar a nadie.",
            ),
            _choice(
                "practice",
                "Pregunta antes de asumir",
                "Elige una forma de organizar tareas que respete preferencias y capacidades reales.",
                "El primer video muestra que una intención amable también puede crear una barrera si decide por Sam. Preguntar abre opciones sin exigir explicaciones personales.",
                "El equipo debe distribuir presentaciones, investigación y diseño. ¿Cómo comienza?",
                (
                    _option("asignar", "Asignar a Sam la tarea más sencilla para evitarle dificultades.", "Decidir sin preguntar convierte una suposición en una limitación impuesta."),
                    _option("preguntar", "Presentar las tareas y preguntar qué rol prefiere cada persona y qué condiciones necesita para participar.", "Distribuye oportunidades mediante preferencias expresadas y necesidades concretas, no mediante estereotipos.", recommended=True),
                    _option("exigir", "Pedir a Sam que explique su información personal antes de elegir un rol.", "La participación no requiere revelar diagnósticos, identidad u otros datos sensibles."),
                ),
            ),
            _video(
                "diversidad-apoyo-narrativo",
                "Responder a un estereotipo sin quitar protagonismo",
                "Aprende con Sam a interrumpir una conducta excluyente, devolver la palabra y acompañar sin revelar información ni tomar decisiones ajenas.",
                "La historia enseña a hablar de la conducta, preguntar en privado qué apoyo se desea y reparar devolviendo crédito, acceso y participación.",
            ),
            _classification(
                "Clasifica reparación y exposición",
                "Distingue las acciones que devuelven participación de las que convierten la ayuda en otra invasión.",
                "El segundo video diferencia una reparación concreta de una intervención que habla por Sam o revela información personal.",
                "Coloca cada tarjeta en «Repara participación» o «Aumenta exposición»:",
                (
                    _category("repara", "Repara participación", "Devuelve palabra, crédito, acceso u oportunidad."),
                    _category("expone", "Aumenta exposición", "Usa información personal o reemplaza la voz de Sam."),
                ),
                (
                    _item("palabra", "Permitir que Sam termine su idea", "Corrige la interrupción en el mismo momento.", "opportunity", "repara"),
                    _item("credito", "Nombrar quién propuso el aporte", "Devuelve autoría sin explicar información privada.", "balance", "repara"),
                    _item("historia", "Contar la historia personal de Sam al grupo", "La intención de defender no autoriza revelar datos confiados.", "broadcast", "expone"),
                    _item("decidir", "Elegir el siguiente paso sin preguntarle", "Sustituye su voz y puede imponer consecuencias no deseadas.", "report", "expone"),
                ),
                "Diferenciaste una reparación que devuelve participación de una intervención que vuelve a quitar protagonismo.",
            ),
            _item_activity(
                "toolkit",
                "Construye el kit de apoyo de Sam",
                "Elige herramientas que corrigen la conducta sin revelar información ni decidir por Sam.",
                "El apoyo no consiste en hablar más fuerte que Sam. Primero interrumpe la conducta cuando sea seguro; después pregunta en privado y repara el acceso o reconocimiento perdido.",
                "Selecciona únicamente las herramientas que pertenecen al kit de apoyo:",
                (
                    _item("devolver-turno", "Devolver la palabra", "Interrumpe la conducta sin exigir que Sam eduque al grupo.", "opportunity", recommended=True),
                    _item("privacidad", "Proteger la información confiada", "Defender no autoriza revelar identidad, diagnóstico u origen.", "lock", recommended=True),
                    _item("preguntar", "Preguntar en privado qué apoyo desea", "Sam conserva voz sobre los siguientes pasos.", "chat", recommended=True),
                    _item("reparar", "Devolver crédito, acceso u oportunidad", "Corrige la consecuencia y reduce la repetición.", "balance", recommended=True),
                    _item("explicar", "Explicar al grupo la identidad de Sam", "Convierte información privada en una exposición que Sam no eligió.", "broadcast", recommended=False),
                ),
                "Construiste un kit que devuelve participación, protege privacidad, consulta y repara.",
            ),
            _choice(
                "completion",
                "Completa la regla de intervención breve",
                "Elige la pieza que devuelve la palabra sin hablar por Sam.",
                "El segundo video propone intervenciones sencillas centradas en la conducta. No hace falta explicar la identidad de Sam ni convertir la ayuda en una hazaña personal.",
                "¿Qué frase devuelve participación y mantiene la privacidad?",
                (
                    _option("protagonista", "Yo sé todo lo que vive Sam; déjenme contarles su historia.", "El apoyo no autoriza revelar información ni reemplazar la voz de Sam."),
                    _option("hecho", "Sam no había terminado. Escuchemos su propuesta y evaluémosla por su contenido.", "Es una intervención concreta del video: devuelve turno, reconoce el aporte y no expone datos personales.", recommended=True),
                    _option("minimizar", "Seguramente fue una broma; mejor continuemos.", "El humor no elimina el impacto y continuar sin corregir puede normalizar la exclusión."),
                ),
            ),
            _item_activity(
                "safety_plan",
                "Puzzle: corrige sin quitar protagonismo",
                "Ordena la ruta de apoyo que enseña el segundo video.",
                "La secuencia comienza con una conducta observable y termina reparando una oportunidad concreta. La información privada de Sam permanece fuera de la actividad.",
                "Ordena la intervención:",
                (
                    _item("hechos", "Nombrar la conducta observable y devolver el turno.", "Habla de la interrupción o comentario, no de una etiqueta sobre quien lo realizó.", "observe"),
                    _item("privado", "Preguntar en privado si Sam quiere hablar o prefiere espacio.", "Escucha sin interrogar ni pedir que justifique su identidad.", "chat"),
                    _item("acompanamiento", "Preguntar qué apoyo desea y respetar la respuesta.", "Sam decide si necesita compañía, información, un canal o ninguna acción adicional.", "support"),
                    _item("reparacion", "Devolver crédito, acceso y oportunidad de participar.", "La reparación corrige la consecuencia y establece un cambio para que no se repita.", "compass"),
                ),
                "Reconstruiste la ruta del video: interrumpir la conducta, consultar en privado, respetar la decisión y reparar.",
                privacy_note="No registres aquí diagnósticos, identidad, orientación, origen ni otros datos sensibles.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué enseña el primer video sobre igualdad y acceso?", ("Dar exactamente lo mismo siempre es suficiente", "Apoyos distintos pueden ser necesarios para garantizar el mismo derecho", "La accesibilidad depende solo de quien la necesita"), 1),
            _quiz("¿Cómo se apoya sin quitar protagonismo?", ("Preguntando en privado qué desea y respetando su decisión", "Contando su historia para convencer al grupo", "Reportando siempre sin consultar"), 0),
            _quiz("¿Qué intervención devuelve participación sin revelar información?", ("Todos ustedes son malas personas", "Sam no había terminado; escuchemos su propuesta", "Yo explicaré la identidad de Sam"), 1),
            *COMMON_QUIZ,
        ),
    },
    {
        "slug": "fundamentos-preventivos",
        "title": "Autocuidado y Prevención Digital",
        "description": "Reconoce intentos de engaño y fortalece privacidad, accesos y redes de apoyo antes de una situación difícil.",
        "duration": 67,
        "learning_items": (
            _video(
                "prevencion-phishing-narrativo",
                "Cómo detectar un mensaje de phishing antes de abrirlo",
                "Acompaña a Diego para reconocer urgencia, remitentes alterados, enlaces ocultos, archivos inesperados y solicitudes de credenciales.",
                "La historia propone una rutina de diez segundos: detenerse, revisar, entrar por el canal conocido y reportar sin reenviar el mensaje.",
            ),
            _guided(
                "La revisión de diez segundos de Diego",
                "Encuentra las señales que el primer video propone revisar antes de abrir un mensaje.",
                "Un correo puede copiar colores y nombres institucionales. Diego no confía solo en la apariencia: revisa la dirección completa, la presión del mensaje y la acción que intenta provocar.",
                (
                    {"title": "Remitente y destino", "body": "Revisa la dirección completa y previsualiza el enlace: el nombre visible y el texto de un botón pueden ocultar otro origen."},
                    {"title": "Urgencia fabricada", "body": "Frases como «último aviso» o «perderás el acceso» buscan impedir que compruebes la información por otra vía."},
                    {"title": "Solicitud peligrosa", "body": "Contraseñas, códigos de verificación, dinero o archivos inesperados requieren detenerse y consultar por un canal conocido."},
                ),
            ),
            _choice(
                "decision",
                "Elige la comprobación independiente",
                "Aplica la rutina del video al supuesto bloqueo de una cuenta universitaria.",
                "Diego cierra el mensaje y entra desde una dirección que ya conoce. También puede llamar al número oficial; nunca utiliza los datos de contacto incluidos en el mensaje sospechoso.",
                "Recibes un correo que anuncia el bloqueo inmediato de tu cuenta y ofrece un botón para iniciar sesión. ¿Qué haces?",
                (
                    _option("abrir-enlace", "Abrir el enlace porque el logotipo y la redacción parecen correctos.", "Un mensaje perfecto también puede ser falso; la apariencia no verifica el destino real."),
                    _option("canal-oficial", "Cerrar el mensaje, escribir la dirección oficial conocida y consultar soporte desde ese portal.", "Es la comprobación independiente del video y evita entregar credenciales al enlace recibido.", recommended=True),
                    _option("reenviar", "Reenviar el correo al grupo para preguntar si a alguien más le funciona.", "Reenviar amplía el engaño. El reporte debe hacerse con la función o el canal institucional correspondiente."),
                ),
            ),
            _item_activity(
                "matching",
                "Señal y comprobación segura",
                "Conecta cada señal del mensaje con una forma de verificarla fuera del propio correo.",
                "Diego no intenta descubrir si el mensaje es verdadero haciendo clic. Usa información conocida y canales separados para comprobar cada detalle.",
                "Relaciona cada señal con la comprobación adecuada:",
                (
                    _item("remitente", "La dirección cambia una letra del dominio institucional.", "Compararla con una dirección oficial guardada revela la diferencia que el nombre visible intenta ocultar.", "review"),
                    _item("urgencia", "El mensaje amenaza con cerrar la cuenta en pocos minutos.", "Entrar directamente al portal conocido permite comprobar si existe una alerta real sin actuar bajo presión.", "pause"),
                    _item("enlace", "El botón muestra un texto oficial, pero apunta a otro sitio.", "Previsualizar el destino sin abrirlo ayuda a detectar un dominio distinto.", "connect"),
                    _item("solicitud", "Pide contraseña, código o aprobación de segundo factor.", "Un canal oficial nunca necesita que compartas estos secretos por correo o chat.", "key"),
                ),
                "Relacionaste las señales del video con comprobaciones que no dependen del mensaje sospechoso.",
            ),
            _choice(
                "practice",
                "Reporta sin ampliar el engaño",
                "Elige la acción que informa del mensaje sin crear nuevas copias entre estudiantes.",
                "El primer video diferencia reportar de reenviar. Diego utiliza la función institucional o contacta soporte desde un canal conocido.",
                "Varias personas reciben el mismo correo sospechoso. ¿Qué haces?",
                (
                    _option("grupo", "Reenviarlo al chat del curso para preguntar quién ya hizo clic.", "El reenvío multiplica enlaces y archivos que pueden seguir causando daño."),
                    _option("oficial", "Usar la función de reportar o contactar soporte desde el portal oficial, sin abrir enlaces ni archivos.", "Informa a quien puede investigar y evita ampliar la distribución del mensaje.", recommended=True),
                    _option("responder", "Responder al remitente y pedirle que demuestre que trabaja en la universidad.", "Responder confirma que la cuenta está activa y mantiene la conversación dentro del canal sospechoso."),
                ),
            ),
            _video(
                "prevencion-cuentas-narrativo",
                "Siete decisiones para proteger tus cuentas",
                "Aprende con Diego a construir una protección cotidiana con claves únicas, gestor, segundo factor, recuperación, revisión de sesiones y copias.",
                "La historia convierte la seguridad en una rutina breve y sostenible que también incluye dispositivos, permisos y una red de apoyo.",
            ),
            _classification(
                "Clasifica la revisión mensual de Diego",
                "Distingue el mantenimiento de acceso de la preparación para recuperar una cuenta.",
                "Las protecciones envejecen: quedan sesiones antiguas, cambian teléfonos y se acumulan permisos. Diego revisa tanto las puertas abiertas como las vías de recuperación.",
                "Coloca cada tarjeta en «Mantener acceso» o «Preparar recuperación»:",
                (
                    _category("acceso", "Mantener acceso", "Cierra sesiones, permisos y software desactualizado."),
                    _category("recuperacion", "Preparar recuperación", "Comprueba datos y respaldos antes de necesitarlos."),
                ),
                (
                    _item("sesiones", "Cerrar dispositivos que ya no se usan", "Reduce accesos antiguos desde la configuración oficial.", "sessions", "acceso"),
                    _item("permisos", "Retirar aplicaciones innecesarias", "Evita que servicios antiguos conserven acceso.", "stop", "acceso"),
                    _item("datos", "Confirmar correo y teléfono de recuperación", "Comprueba que las vías propias siguen funcionando.", "support", "recuperacion"),
                    _item("codigos", "Guardar códigos de respaldo separados", "Permite volver a entrar si el teléfono principal no está disponible.", "document", "recuperacion"),
                ),
                "Clasificaste las tareas que mantienen el acceso y las que preparan una recuperación segura.",
            ),
            _item_activity(
                "toolkit",
                "Construye el kit preventivo de Diego",
                "Elige las herramientas que forman una protección cotidiana sostenible.",
                "Diego no memoriza veinte variaciones de una clave. Construye un sistema con credenciales únicas, recuperación actualizada y revisiones breves.",
                "Selecciona únicamente las herramientas que pertenecen al kit preventivo:",
                (
                    _item("unicas", "Claves únicas en un gestor confiable", "Evitan que una filtración abra varias cuentas.", "key", recommended=True),
                    _item("segundo-factor", "Segundo factor y códigos separados", "Añaden una barrera y una vía de recuperación.", "lock", recommended=True),
                    _item("recuperacion", "Recuperación actualizada", "Evita quedar fuera de la cuenta y permite retirar datos desconocidos.", "support", recommended=True),
                    _item("sesiones", "Revisión mensual de sesiones", "Cierra equipos y permisos que ya no se necesitan.", "sessions", recommended=True),
                    _item("repetida", "Usar una variación de la misma clave", "Una credencial filtrada puede facilitar el acceso a varias cuentas.", "repeat", recommended=False),
                ),
                "Construiste un kit con claves únicas, segunda barrera, recuperación vigente y revisión mensual.",
            ),
            _choice(
                "completion",
                "Completa la regla del segundo factor",
                "Elige la pieza que aplica la rutina preventiva de Diego.",
                "El video explica que muchas solicitudes de aprobación pueden intentar cansarte hasta que aceptes por error. Una notificación no esperada se rechaza y se investiga desde la cuenta oficial.",
                "Tu teléfono recibe varias solicitudes de inicio de sesión que no comenzaste. ¿Qué haces?",
                (
                    _option("aceptar", "Aceptar una solicitud para que las notificaciones se detengan.", "Aceptar puede autorizar el acceso que otra persona está intentando conseguir."),
                    _option("proteger", "Rechazarla, entrar directamente a la cuenta, revisar sesiones y cambiar la clave si existe riesgo.", "Aplica el orden del video sin usar enlaces ni compartir códigos.", recommended=True),
                    _option("compartir", "Enviar una captura con el código al grupo para pedir ayuda.", "El código de verificación y los datos de acceso no deben compartirse; utiliza soporte oficial."),
                ),
            ),
            _item_activity(
                "safety_plan",
                "Puzzle: construye el sistema de protección de Diego",
                "Ordena una configuración sostenible desde las credenciales hasta la revisión mensual.",
                "El video enseña que la seguridad no necesita ocupar todo el día. Un sistema preparado reduce decisiones impulsivas cuando aparece una alerta.",
                "Ordena la construcción del sistema:",
                (
                    _item("claves", "Crear claves únicas y guardarlas en un gestor confiable.", "Una frase maestra fuerte reemplaza las variaciones repetidas entre servicios.", "lock"),
                    _item("factor", "Activar segundo factor y guardar códigos fuera del teléfono.", "Una contraseña robada deja de ser suficiente y existe una vía de recuperación separada.", "support"),
                    _item("recuperacion", "Actualizar recuperación y preparar una copia separada.", "Comprueba que el correo, teléfono y respaldo todavía funcionan antes de necesitarlos.", "university"),
                    _item("revision", "Revisar sesiones, permisos y actualizaciones cada mes.", "Una rutina breve permite cerrar accesos antiguos y mantener el sistema vigente.", "emergency"),
                ),
                "Reconstruiste el sistema del video: claves únicas, segunda barrera, recuperación y revisión periódica.",
                privacy_note="No escribas aquí contraseñas, códigos, correos de recuperación ni datos de tus dispositivos.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué cuatro elementos forman la revisión rápida de un mensaje?", ("Color, longitud, saludo y firma", "Remitente, urgencia, enlace y solicitud", "Fecha, tamaño, idioma y archivo"), 1),
            _quiz("¿Qué evita que una filtración abra varias cuentas?", ("Usar claves únicas guardadas en un gestor confiable", "Cambiar una letra de la misma clave", "Guardar la clave en un chat"), 0),
            _quiz("¿Qué debe hacerse con una solicitud de segundo factor no iniciada?", ("Aceptarla para detener avisos", "Compartir el código con soporte", "Rechazarla y revisar la cuenta desde el canal oficial"), 2),
            *COMMON_QUIZ,
        ),
    },
)
