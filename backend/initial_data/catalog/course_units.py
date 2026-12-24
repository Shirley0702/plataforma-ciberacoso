"""Contenido formativo interactivo de las rutas de aprendizaje."""


def _visual_lab(title, summary, content, prompt, cards, completion_message, duration=6):
    return {
        "title": title,
        "summary": summary,
        "content": content,
        "duration": duration,
        "interaction_type": "guided",
        "interaction_prompt": prompt,
        "interaction_config": {
            "cards": cards,
            "completion_message": completion_message,
        },
    }


def _video(
    asset_slug,
    title,
    summary,
    content,
    duration=4,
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
            "captions_url": f"{asset_root}/captions/{asset_slug}.vtt",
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


def _application_puzzle(
    title,
    summary,
    content,
    prompt,
    slots,
    completion_feedback,
    duration=7,
):
    return {
        "title": title,
        "summary": summary,
        "content": content,
        "duration": duration,
        "interaction_type": "completion",
        "interaction_prompt": prompt,
        "interaction_config": {
            "application_slots": slots,
            "completion_feedback": completion_feedback,
        },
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


def _decision_path(
    option_id,
    label,
    feedback,
    follow_up_prompt,
    follow_up_options,
    principle,
    recommended=False,
):
    option = _option(option_id, label, feedback, recommended)
    option.update(
        {
            "follow_up_prompt": follow_up_prompt,
            "follow_up_options": follow_up_options,
            "principle": principle,
        }
    )
    return option


def _application_slot(slot_id, label, prompt, options):
    return {
        "id": slot_id,
        "label": label,
        "prompt": prompt,
        "options": options,
    }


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


def _quiz(text, options, correct_index, *, module):
    return {
        "text": text,
        "options": options,
        "correct_index": correct_index,
        "module": module,
    }


COURSE_UNITS = (
    {
        "slug": "acoso-vertical",
        "title": "Límites en Relaciones de Autoridad",
        "description": "Practica cómo reconocer límites, conservar hechos y pedir acompañamiento ante una relación de autoridad.",
        "duration": 59,
        "learning_items": (
            _video(
                "autoridad-limites-narrativo",
                "Cuando una corrección deja de enseñar",
                "Acompaña a Ana para distinguir una retroalimentación exigente de una conducta que usa la autoridad para humillar o presionar.",
                "La historia compara dos tutorías y enseña a observar criterios, posibilidad de preguntar, exposición pública, represalias e impacto antes de decidir cómo actuar.",
            ),
            _visual_lab(
                "Retroalimentación o presión",
                "Aplica criterios de aprendizaje, participación y seguridad a tres situaciones nuevas.",
                "Las decisiones no dependen del cargo ni del tono. Examina si existe un criterio verificable, libertad para preguntar y consecuencias por disentir.",
                "Analiza tres situaciones nuevas. Decide cuál respuesta conserva aprendizaje, participación y opciones frente a una autoridad.",
                (
                    {
                        "id": "retroalimentacion-publica",
                        "title": "Corrección frente al curso",
                        "prompt": "Una docente señala un error delante del grupo, pero no explica el criterio ni permite preguntas.",
                        "body": "Una corrección que enseña explica el criterio, se centra en el trabajo y permite aclaraciones sin humillar.",
                        "options": (
                            _option("pedir-criterio", "Pedir el criterio concreto y un espacio para aclararlo.", "Convierte la crítica en información verificable y evita discutir sobre la persona.", recommended=True),
                            _option("aceptar-silencio", "Guardar silencio porque toda corrección pública enseña.", "La autoridad no convierte automáticamente una exposición personal en retroalimentación útil."),
                        ),
                    },
                    {
                        "id": "amenaza-oportunidad",
                        "title": "Una oportunidad condicionada",
                        "prompt": "Un tutor insinúa que hacer más preguntas podría afectar una futura recomendación.",
                        "body": "Condicionar notas u oportunidades reduce la libertad de preguntar; conviene registrar el hecho y buscar acompañamiento.",
                        "options": (
                            _option("registrar-apoyo", "Registrar la frase y consultar con compañía por un canal formal.", "Conserva hechos, apoyo y opciones sin exponerte a una conversación aislada.", recommended=True),
                            _option("negociar-solo", "Ofrecer no preguntar más a cambio de la recomendación.", "Aceptar la condición refuerza la presión y elimina tu posibilidad de aclarar dudas."),
                        ),
                    },
                    {
                        "id": "impacto-repetido",
                        "title": "Participación que disminuye",
                        "prompt": "Después de varias tutorías, una estudiante evita asistir y teme que cualquier duda se use en su contra.",
                        "body": "La repetición y el impacto observable ayudan a reconocer un patrón, incluso si cada episodio se minimiza por separado.",
                        "options": (
                            _option("mirar-patron", "Reunir fechas, hechos e impacto antes de decidir el siguiente paso.", "Observar el patrón permite explicar lo ocurrido sin adivinar intenciones.", recommended=True),
                            _option("ignorar-impacto", "Evaluar solo la última tutoría y descartar las anteriores.", "Separar los episodios oculta la repetición y el cambio que ya produjo en la participación."),
                        ),
                    },
                ),
                "Usaste criterios de aprendizaje, participación y seguridad para decidir ante una autoridad.",
            ),
            _choice(
                "decision",
                "Elige el primer paso ante una autoridad",
                "Compara tres caminos después de una exposición pública.",
                "Ante una diferencia de poder no hace falta adivinar intenciones ni responder bajo presión. Observar hechos, registrar el impacto y conservar opciones protege la decisión.",
                "Después de una tutoría humillante, una estudiante evita participar y teme una represalia académica. ¿Qué primer camino conserva mejor sus opciones?",
                (
                    _decision_path(
                        "responder-solo",
                        "Volver a solas y exigir una explicación inmediatamente.",
                        "La conversación ocurre con la misma diferencia de poder y sin apoyo; la estudiante se bloquea y sale sin acuerdos verificables.",
                        "La conversación ya empezó a sentirse insegura. ¿Cómo recuperas opciones?",
                        (
                            _option("salir-acompanada", "Pausar, salir y retomarlo con acompañamiento.", "Recupera seguridad y permite decidir el siguiente paso con calma.", recommended=True),
                            _option("seguir-discutiendo", "Continuar hasta obtener una respuesta en ese momento.", "Permanecer bajo presión reduce la capacidad de decidir y documentar lo ocurrido."),
                        ),
                        "Pausar no es perder: cambia el contexto antes de intentar resolver el problema.",
                    ),
                    _decision_path(
                        "registrar-apoyo",
                        "Anotar lo ocurrido y hablar con alguien de confianza.",
                        "La estudiante conserva hechos concretos y puede explicar cómo cambió su participación sin adivinar intenciones.",
                        "Tienes notas y apoyo. ¿Cómo preparas una consulta útil?",
                        (
                            _option("ordenar-hechos", "Ordenar hechos, fechas e impacto y definir qué necesita.", "Una consulta concreta facilita orientación y mantiene el foco en la conducta.", recommended=True),
                            _option("agregar-rumores", "Completar lo que falta con rumores y conclusiones sobre la persona.", "Las suposiciones debilitan los hechos y pueden desviar la respuesta."),
                        ),
                        "Documentar sirve cuando transforma una experiencia confusa en hechos, impacto y una petición concreta.",
                        recommended=True,
                    ),
                    _decision_path(
                        "publicar",
                        "Publicar una captura para que el grupo decida quién tiene razón.",
                        "La captura circula sin contexto, aparecen comentarios y la estudiante pierde control sobre quién recibe la información.",
                        "La captura ya se compartió. ¿Qué reduce el daño sin borrar la evidencia?",
                        (
                            _option("detener-resguardar", "Detener nuevas copias y guardar el original en privado.", "Reduce la exposición sin destruir el contexto que puede necesitarse.", recommended=True),
                            _option("buscar-votos", "Seguir publicando para reunir más opiniones a favor.", "Más difusión aumenta la exposición y no convierte al grupo en un canal de solución."),
                        ),
                        "Conservar evidencia no significa hacerla pública: se puede resguardar y compartir solo con quien corresponde.",
                    ),
                ),
            ),
            _item_activity(
                "matching",
                "Separa enseñanza de presión",
                "Conecta cada señal de una tutoría con lo que permite reconocer.",
                "No se decide por el tono de voz ni por una sola palabra: se compara si existen criterios, preguntas, privacidad y libertad frente a una posible represalia.",
                "Conecta cada señal con su significado:",
                (
                    _item("rubrica", "La corrección se apoya en una rúbrica y ejemplos.", "Se centra en el trabajo y permite comprobar qué debe mejorarse.", "document"),
                    _item("preguntas", "Se puede preguntar sin ser ridiculizado.", "Existe espacio para comprender, aclarar y aprender.", "chat"),
                    _item("publico", "La crítica cambia al plano personal frente al grupo.", "La exposición pública deja de enseñar y aumenta la presión.", "observe"),
                    _item("represalia", "Se insinúa que preguntar afectará oportunidades o notas.", "La diferencia de poder se utiliza para condicionar el silencio.", "flag"),
                ),
                "Relacionaste criterios observables sin adivinar intenciones ni etiquetar a una persona.",
            ),
            _choice(
                "practice",
                "Practica una respuesta que conserve opciones",
                "Elige una frase breve para salir de una conversación que ya no se siente segura.",
                "No hace falta resolver el problema en el mismo momento. Se puede pedir tiempo, terminar la conversación y preparar una consulta acompañada.",
                "Una tutoría se vuelve personal y ya no puedes pensar con claridad. ¿Qué frase protege mejor tu siguiente decisión?",
                (
                    _option("discutir", "No me voy a ir de aquí hasta demostrar que usted está equivocado.", "Permanecer bajo presión puede cerrar opciones y aumentar el conflicto."),
                    _option("pausa", "Necesito revisarlo con calma. Seguimos otro día y con acompañamiento.", "La frase establece una pausa, evita una confrontación inmediata y conserva el derecho a buscar apoyo.", recommended=True),
                    _option("aceptar", "Tiene razón en todo. Le prometo que no volveré a hacer preguntas.", "Aceptar por temor no convierte la situación en segura ni permite aclarar criterios académicos."),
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
                "Distingue las preguntas dirigidas al servicio de las decisiones que siguen siendo tuyas.",
                "Informarse antes de compartir datos protege. Preguntar por las reglas del canal no equivale a elegir inmediatamente un procedimiento.",
                "Coloca cada tarjeta en «Preguntar al servicio» o «Decidir personalmente»:",
                (
                    _category("servicio", "Preguntar al servicio", "Aclara reglas, registro y confidencialidad antes de compartir."),
                    _category("personal", "Decidir personalmente", "Son elecciones que conservas después de informarte."),
                ),
                (
                    _item("confidencial", "Quién puede acceder a la conversación", "Aclara los límites de confidencialidad del canal.", "lock", "servicio"),
                    _item("registro", "Qué información queda registrada", "Permite conocer cómo se tratarán nombres, notas o documentos.", "document", "servicio"),
                    _item("camino", "Qué opción desea considerar", "Puedes elegir orientación, acompañamiento u otro camino después de conocerlos.", "compass", "personal"),
                    _item("compania", "Con quién desea acudir", "Decides si quieres compañía y quién puede acompañarte sin imponer decisiones.", "support", "personal"),
                ),
                "Diferenciaste la información que debe ofrecer el servicio de las decisiones que siguen en tus manos.",
            ),
            _item_activity(
                "toolkit",
                "Construye un kit de apoyo",
                "Elige las herramientas que permiten buscar orientación sin entregar el control.",
                "Pedir orientación no equivale a denunciar. Primero se recupera la calma, se ordena la información y se conocen las condiciones del canal antes de elegir.",
                "Selecciona únicamente las herramientas que pertenecen al kit de apoyo:",
                (
                    _item("salir", "Alejarse de la presión", "Permite recuperar calma antes de tomar una decisión.", "pause", recommended=True),
                    _item("tres-partes", "Ordenar hechos, interpretación y necesidad", "Ayuda a preparar una consulta clara sin publicar información.", "document", recommended=True),
                    _item("confidencialidad", "Preguntar por confidencialidad y registro", "Permite conocer las reglas antes de compartir detalles sensibles.", "lock", recommended=True),
                    _item("companero", "Elegir a quien escuche sin imponer", "Mantiene la decisión en ti y facilita preparar preguntas.", "support", recommended=True),
                    _item("publicar", "Publicar capturas para recibir opiniones", "Multiplica la exposición y deja la decisión en una audiencia desconocida.", "broadcast", recommended=False),
                ),
                "Construiste un kit que combina calma, hechos, información sobre el canal y acompañamiento elegido.",
            ),
            _application_puzzle(
                "Consulta sin perder el control",
                "Combina tres piezas para preparar una primera consulta.",
                "Aplica lo aprendido en un caso distinto: conocer el servicio antes de compartir información permite elegir con más claridad.",
                "Una estudiante quiere conocer el servicio de orientación sin revelar todavía su situación. Construye su primera consulta.",
                (
                    _application_slot("inicio", "Propósito", "Explica por qué se acerca.", (
                        _option("conocer", "Quisiera conocer el servicio.", "Comienza con el propósito, sin exponer detalles.", recommended=True),
                        _option("contar-todo", "Voy a contar todo de inmediato.", "Primero puede conocer las reglas del servicio."),
                    )),
                    _application_slot("pregunta", "Información", "Pregunta por una condición importante.", (
                        _option("confidencial", "¿Qué información es confidencial?", "Conocer la confidencialidad ayuda a decidir qué compartir.", recommended=True),
                        _option("decidir-por-mi", "¿Pueden decidir por mí?", "Recibir orientación no significa entregar la decisión."),
                    )),
                    _application_slot("control", "Siguiente paso", "Conserva la decisión personal.", (
                        _option("elegir-despues", "Luego elegiré qué compartir.", "Mantiene el control sobre la información.", recommended=True),
                        _option("autorizar-todo", "Autorizo cualquier acción.", "Una consulta inicial no necesita una autorización abierta."),
                    )),
                ),
                "Construiste una consulta clara: conocer, preguntar y decidir después.",
            ),
            _item_activity(
                "safety_plan",
                "Planifica una consulta con control",
                "Ordena una ruta aplicable a una situación nueva.",
                "Conocer las opciones no obliga a denunciar ni a confrontar de inmediato. Cada paso prepara una decisión más informada.",
                "Alguien siente presión de una autoridad y desea informarse antes de decidir. Ordena una ruta segura:",
                (
                    _item("pausa", "Salir de la presión y recuperar calma.", "Se puede terminar la conversación e ir a un lugar seguro antes de responder.", "pause"),
                    _item("evidencia", "Ordenar hechos y conservar información completa.", "Registra fecha, palabras y contexto en privado, sin publicar ni editar el material.", "document"),
                    _item("preguntas", "Preguntar por confidencialidad, registro y opciones.", "Conocer el funcionamiento del canal permite decidir cuánto compartir.", "compass"),
                    _item("persona", "Con esa información, decidir el siguiente paso y quién te acompaña.", "La decisión sigue siendo propia y se puede acudir con una persona de confianza.", "support"),
                ),
                "Aplicaste una ruta gradual: calma, hechos, información y acompañamiento elegido.",
                privacy_note="No guardes aquí nombres, capturas ni información personal.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué distingue una corrección que enseña de una que presiona?", ("Explica el criterio y permite preguntas", "La hace una persona con experiencia", "Se dice en público para que todos aprendan"), 0, module=1),
            _quiz("Antes de contar detalles en un servicio de orientación, ¿qué conviene hacer?", ("Reunir pruebas y enviarlas a todo el curso", "Preguntar por confidencialidad, registro y opciones", "Pedir que citen de inmediato a la otra persona"), 1, module=2),
            _quiz("Una autoridad te humilla y quieres pedir apoyo. ¿Qué secuencia conserva mejor tu control?", ("Responder en el momento, publicar lo ocurrido y esperar apoyo", "Guardar silencio, dejar de asistir y pedir un cambio de grupo", "Recuperar calma, ordenar hechos, conocer el canal y elegir apoyo"), 2, module=2),
            _quiz("Una docente corrige un trabajo con una rúbrica, explica el criterio y permite preguntas. ¿Qué indica esta situación?", ("Es una retroalimentación que enseña", "Es presión, porque la nota depende de ella", "Es un trato especial que conviene rechazar"), 0, module=1),
            _quiz("Un tutor insinúa que hacer preguntas afectará una recomendación. ¿Qué conviene observar primero?", ("Si otras personas del grupo también guardan silencio", "La condición, la diferencia de poder y su impacto", "Si el tutor tiene fama de ser muy exigente"), 1, module=1),
            _quiz("Una crítica pasa del trabajo a insultos personales frente al grupo. ¿Qué respuesta conserva más opciones?", ("Contestar en el mismo tono para que el trato sea igual", "Anotar hechos e impacto y consultar con compañía", "Dejarlo pasar y borrar los mensajes para olvidarlo"), 1, module=1),
            _quiz("Tienes una captura que puede servir como evidencia. ¿Cómo conviene manejarla?", ("Publicarla sin nombres para saber qué opinan los demás", "Guardarla y compartir solo lo necesario por un canal adecuado", "Recortarla para que se entienda mejor y enviarla a todo el curso"), 1, module=2),
            _quiz("Antes de explicar una situación en una oficina de orientación, la confidencialidad no está clara. ¿Qué conviene hacer?", ("Preguntar quién verá la información y qué opciones hay", "Contar todo de una vez para que la ayuda sea más rápida", "Retirarse y no volver, porque el servicio no parece seguro"), 0, module=2),
            _quiz("Durante una reunión, una estudiante siente peligro o teme una represalia inmediata. ¿Cuál es la prioridad?", ("Quedarse hasta obtener una disculpa o una explicación", "Salir a un lugar seguro y buscar acompañamiento", "Grabar lo que ocurre y publicarlo desde el mismo lugar"), 1, module=2),
            _quiz("Una persona afectada ya conoce varias rutas institucionales. ¿Quién decide el siguiente paso?", ("La persona que la orienta, porque conoce el reglamento", "Su familia o sus amistades, porque la conocen mejor", "Ella misma, con información clara y el apoyo que elija"), 2, module=2),
        ),
    },
    {
        "slug": "acoso-horizontal",
        "title": "Convivencia y Presión entre Pares",
        "description": "Practica límites, apoyo entre compañeros y respuestas seguras ante exclusión o presión grupal.",
        "duration": 59,
        "learning_items": (
            _video(
                "pares-presion-narrativo",
                "Del desacuerdo puntual a la presión repetida",
                "Acompaña a Mateo para reconocer cuándo una diferencia entre compañeros se convierte en exclusión, presión o castigo por poner límites.",
                "La historia enseña a revisar repetición, poder dentro del grupo, consentimiento e impacto, sin asumir que toda discusión es igual.",
            ),
            _visual_lab(
                "Conflicto o presión grupal",
                "Aplica repetición, poder, consentimiento e impacto a tres situaciones de trabajo en grupo.",
                "Un desacuerdo puede negociarse. El problema cambia cuando poner un límite provoca exclusión, pérdida de información o una decisión obtenida bajo amenaza.",
                "Resuelve tres situaciones del trabajo en grupo. Decide cuándo negociar y cuándo proteger participación, evidencia y apoyo.",
                (
                    {
                        "id": "desacuerdo-negociable",
                        "title": "Dos propuestas distintas",
                        "prompt": "El equipo discrepa sobre el formato, pero todos conservan acceso y tiempo para explicar su idea.",
                        "body": "Un desacuerdo puede negociarse cuando existe espacio para responder y nadie pierde pertenencia por opinar distinto.",
                        "options": (
                            _option("comparar-criterios", "Comparar criterios y acordar una prueba breve de ambas ideas.", "Mantiene la participación y transforma el desacuerdo en una decisión compartida.", recommended=True),
                            _option("expulsar-minoria", "Excluir a quien sostiene la propuesta menos popular.", "La mayoría no necesita quitar participación para resolver una diferencia de trabajo."),
                        ),
                    },
                    {
                        "id": "exclusion-repetida",
                        "title": "Información que deja de llegar",
                        "prompt": "Durante dos semanas cambian reuniones sin avisar a una persona después de que pidió detener una broma.",
                        "body": "La repetición y el castigo por marcar un límite convierten hechos aislados en un patrón de exclusión.",
                        "options": (
                            _option("registrar-repeticion", "Guardar cambios, fechas y mensajes; pedir apoyo para recuperar acceso.", "Relaciona la repetición con su impacto y conserva elementos para solicitar una solución.", recommended=True),
                            _option("culparse", "Asumir que perder información es el precio de haber puesto un límite.", "Pedir que una broma se detenga no justifica perder información ni participación académica."),
                        ),
                    },
                    {
                        "id": "si-bajo-presion",
                        "title": "El supuesto permiso del grupo",
                        "prompt": "Alguien acepta una publicación porque le advierten que, si se niega, saldrá del chat del proyecto.",
                        "body": "Una elección no es libre cuando negarse implica exclusión o pérdida de recursos necesarios.",
                        "options": (
                            _option("detener-presion", "No publicar y separar el acceso al proyecto de esa decisión personal.", "Devuelve libertad para decidir sin usar la pertenencia como amenaza.", recommended=True),
                            _option("tomar-como-si", "Publicar porque finalmente respondió que sí.", "La respuesta fue obtenida bajo una consecuencia que limita la capacidad real de negarse."),
                        ),
                    },
                ),
                "Usaste repetición, poder, consentimiento e impacto para distinguir un desacuerdo de una presión.",
            ),
            _choice(
                "decision",
                "Elige el siguiente paso ante la presión del grupo",
                "Compara tres caminos cuando una broma ya se repite y afecta la participación.",
                "Cuando alguien empieza a evitar clases y recibe menos información del proyecto, conviene revisar seguridad, objetivo y apoyo antes de confrontar al grupo.",
                "El grupo vuelve a compartir la imagen de un compañero y amenaza con excluirlo si pide que se detenga. ¿Qué camino protege mejor sus opciones?",
                (
                    _decision_path(
                        "aceptar",
                        "Aceptar para no perder su lugar en el grupo.",
                        "La imagen sigue circulando y la amenaza se vuelve una regla implícita para permanecer en el proyecto.",
                        "Dijo que sí bajo presión. ¿Cómo puede recuperar capacidad de decidir?",
                        (
                            _option("separar-acceso", "Separar el proyecto de la publicación y pedir apoyo.", "Separa una necesidad académica de una decisión personal y cuestiona la presión.", recommended=True),
                            _option("aguantar", "Seguir aceptando para evitar más discusiones con el grupo.", "Ceder repetidamente mantiene la condición y puede aumentar el impacto."),
                        ),
                        "Un sí pierde validez cuando negarse implica exclusión o pérdida de recursos necesarios.",
                    ),
                    _decision_path(
                        "evaluar-apoyo",
                        "No reenviar, guardar el contexto y hablar con alguien de confianza.",
                        "Conserva el contexto, identifica qué quiere detener y no queda solo frente al grupo.",
                        "¿Cómo convierte el apoyo en un siguiente paso concreto?",
                        (
                            _option("definir-plan", "Elegir objetivo, apoyo, canal y una alternativa si hay represalia.", "Un plan anticipa riesgos y permite actuar sin improvisar.", recommended=True),
                            _option("delegar-todo", "Entregar el teléfono y dejar que otra persona decida y responda por él.", "El apoyo acompaña; no debe quitarle el control de su decisión."),
                        ),
                        "Buscar apoyo es construir un plan con la persona, no sustituir su voz.",
                        recommended=True,
                    ),
                    _decision_path(
                        "contraatacar",
                        "Publicar información privada del grupo para equilibrar la situación.",
                        "Aparece una segunda exposición, el conflicto escala y ya existen más personas afectadas.",
                        "El contraataque ya ocurrió. ¿Cómo detienes la escalada?",
                        (
                            _option("retirar-reparar", "Retirar lo que controla y pedir apoyo para reparar el daño.", "Detiene nuevas copias y permite abordar el problema original sin justificar otro daño.", recommended=True),
                            _option("subir-mas", "Publicar más información hasta que el grupo elimine la imagen.", "La escalada aumenta riesgos y hace más difícil recuperar participación y confianza."),
                        ),
                        "Reparar no significa negar lo ocurrido: detiene el daño nuevo y conserva el problema original para resolverlo.",
                    ),
                ),
            ),
            _item_activity(
                "matching",
                "Las cuatro claves del patrón",
                "Relaciona repetición, poder, consentimiento e impacto con situaciones entre compañeros.",
                "No todo conflicto es presión. Estas cuatro claves ayudan a ver cuándo una persona pierde capacidad de decidir y participar.",
                "Conecta cada situación con la clave que permite interpretarla:",
                (
                    _item("repeticion", "La misma broma y exclusión aparecen durante varias semanas.", "La repetición convierte un hecho aislado en un patrón que debe observarse completo.", "repeat"),
                    _item("poder", "El grupo controla el chat, las tareas y la información del proyecto.", "Quien controla recursos o pertenencia puede reducir la capacidad de respuesta de otra persona.", "sessions"),
                    _item("consentimiento", "Decir que sí evita quedar fuera, pero no se puede negar sin castigo.", "Una elección bajo amenaza de exclusión no es libre.", "lock"),
                    _item("impacto", "Un compañero deja de participar y pierde información necesaria.", "El efecto observable ayuda a decidir que la situación necesita apoyo, aunque otras personas la minimicen.", "observe"),
                ),
                "Completaste el mapa del patrón usando hechos observables y no suposiciones sobre el grupo.",
            ),
            _choice(
                "practice",
                "Ensaya un límite breve y seguro",
                "Elige una respuesta que nombre la conducta sin iniciar una confrontación innecesaria.",
                "Antes de poner un límite conviene revisar seguridad y apoyo. Cuando existe un espacio seguro, una frase concreta puede dejar clara la petición sin discutir intenciones.",
                "En un chat académico vuelven a publicar una imagen tuya sin permiso. ¿Qué mensaje establece un límite claro?",
                (
                    _option("ataque", "Ustedes son personas horribles y publicaré todo lo que sé del grupo.", "El ataque aumenta la exposición y desplaza la conversación hacia una amenaza mutua."),
                    _option("limite", "No autorizo que compartan esa imagen. Dejen de enviarla y bórrenla.", "Describe la conducta, retira el permiso y pide una acción concreta sin revelar información adicional.", recommended=True),
                    _option("broma", "Está bien, sigan con la broma. No quiero que piensen que exagero.", "Aceptar para evitar el castigo social no protege el límite ni detiene el patrón."),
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
                "Acompañar significa ofrecer opciones y escuchar la respuesta, no investigar ni asumir el siguiente paso.",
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
                "Construye un kit de acompañamiento",
                "Elige herramientas que protegen privacidad y respetan la decisión de la persona.",
                "La pregunta cambia de «¿cómo resuelvo esto?» a «¿cómo devuelvo control sin multiplicar la exposición?». Acompañar es acercarse sin investigar ni decidir por la otra persona.",
                "Selecciona únicamente las herramientas que pertenecen al kit de acompañamiento:",
                (
                    _item("no-reenviar", "Detener el reenvío", "Evita crear nuevas copias aunque la intención sea pedir opiniones.", "stop", recommended=True),
                    _item("acercarse", "Acercarse en privado", "Ofrece apoyo sin convertir la conversación en un interrogatorio.", "chat", recommended=True),
                    _item("preguntar", "Preguntar qué apoyo desea", "Permite elegir entre escucha, información, compañía o espacio.", "help", recommended=True),
                    _item("acompanar", "Estar presente sin hablar por la persona", "Acompaña el paso elegido y conserva su protagonismo.", "support", recommended=True),
                    _item("investigar", "Pedir al grupo todos los detalles", "Transforma el apoyo en una investigación y aumenta la circulación de información.", "observe", recommended=False),
                ),
                "Construiste un kit para detener la difusión, acercarte en privado, preguntar y acompañar sin imponer.",
            ),
            _application_puzzle(
                "Ofrece apoyo sin investigar",
                "Construye un acercamiento breve y respetuoso.",
                "Acompañar empieza por observar, respetar el silencio y ofrecer una opción concreta.",
                "Una compañera se aleja después de que el grupo compartió una publicación. Prepara un acercamiento privado.",
                (
                    _application_slot("observacion", "Observación", "Menciona solo lo que viste.", (
                        _option("note", "Noté que el grupo compartió algo.", "Describe un hecho sin afirmar lo que la otra persona siente.", recommended=True),
                        _option("se-todo", "Sé exactamente lo que te pasó.", "No puedes conocer su experiencia sin escucharla."),
                    )),
                    _application_slot("respeto", "Espacio", "Evita convertir el apoyo en interrogatorio.", (
                        _option("sin-explicar", "No tienes que explicarlo.", "Respeta el silencio y reduce presión.", recommended=True),
                        _option("detalles", "Necesito todos los detalles.", "Pedir detalles no es una condición para apoyar."),
                    )),
                    _application_slot("oferta", "Apoyo", "Ofrece ayuda sin imponerla.", (
                        _option("acompanar", "Puedo acompañarte si quieres.", "La persona conserva la decisión.", recommended=True),
                        _option("ya-reporte", "Ya decidí reportarlo.", "Actuar sin consultar puede quitar control."),
                    )),
                ),
                "Construiste un acercamiento que observa, respeta y ofrece apoyo.",
            ),
            _item_activity(
                "safety_plan",
                "Planifica el acompañamiento",
                "Ordena una respuesta para una situación distinta.",
                "En un grupo circula contenido sin permiso. La ayuda comienza cortando la difusión y termina con el apoyo que la persona elija.",
                "Ordena una ruta de acompañamiento que no quite control:",
                (
                    _item("cortar", "Detener el reenvío y no multiplicar la exposición.", "La ayuda comienza por no crear nuevas copias ni rumores.", "stop"),
                    _item("privado", "Acercarse en privado y escuchar sin interrogar.", "La persona decide cuánto desea contar.", "chat"),
                    _item("preguntar", "Preguntar si necesita escucha, información, compañía o espacio.", "Nombrar opciones concretas evita imponer una única forma de ayuda.", "help"),
                    _item("acompanar", "Acompañar el siguiente paso que la persona elija.", "Puede estar presente sin hablar por ella ni prometer un resultado.", "compass"),
                ),
                "Aplicaste una ruta de apoyo: detener, acercarse, preguntar y acompañar.",
                privacy_note="Los nombres de tus contactos deben permanecer fuera de esta plataforma.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué cuatro elementos ayudan a reconocer la presión repetida entre pares?", ("Edad, popularidad, notas y horario", "Repetición, poder, consentimiento e impacto", "Número de mensajes, lugar, hora y duración"), 1, module=1),
            _quiz("¿Cómo conviene empezar a acompañar a alguien afectado por un grupo?", ("Sin reenviar nada y acercándose en privado", "Preguntando a todo el grupo quién empezó", "Denunciando lo ocurrido en el chat del curso"), 0, module=2),
            _quiz("¿Qué mantiene el control en la persona acompañada?", ("Resolver el problema sin molestarle con consultas", "Prometerle que nadie más llegará a saberlo", "Preguntar qué apoyo desea y respetar su decisión"), 2, module=2),
            _quiz("Un desacuerdo ocurrió una vez y ambas personas pudieron explicar su postura. ¿Qué tendría que aparecer para hablar de presión repetida?", ("Repetición, desequilibrio de poder e impacto", "Que la discusión ocurra delante de todo el grupo", "Que una de las dos personas tenga más amistades"), 0, module=1),
            _quiz("Un grupo amenaza con excluir a un compañero si no comparte una captura privada. ¿Qué señal es más importante?", ("Que la captura se pidió fuera del horario de clases", "Que usan la pertenencia para anular su decisión", "Que el grupo escribió muchos mensajes seguidos"), 1, module=1),
            _quiz("Recibes una captura sobre un compañero. ¿Qué primera acción evita aumentar el daño?", ("No reenviarla y acercarte en privado", "Pedir más capturas para entender el contexto", "Compartirla sin nombres para pedir consejo"), 0, module=1),
            _quiz("Un compañero dice que por ahora solo quiere que alguien lo acompañe. ¿Qué respuesta respeta su control?", ("Reportar sin avisarle, porque así es más rápido", "Escucharlo y revisar las opciones con él", "Animarlo a enfrentar al grupo esa misma tarde"), 1, module=2),
            _quiz("Una amistad promete guardar secreto absoluto antes de conocer el riesgo. ¿Qué sería más responsable?", ("Explicar que pedirá ayuda si hay peligro inmediato", "Cumplir la promesa aunque alguien corra un peligro", "Contarlo al grupo para repartir la responsabilidad"), 0, module=2),
            _quiz("El chat grupal sigue presionando a un compañero, que se siente inseguro. ¿Qué plan es más protector?", ("Responder cada mensaje hasta convencer al grupo", "Silenciar el chat, guardar evidencia y buscar apoyo", "Salir del chat y borrar todos los mensajes recibidos"), 1, module=2),
            _quiz("Existe una amenaza inmediata contra la integridad de una persona. ¿Qué cambia en la respuesta?", ("Se prioriza la ayuda urgente y un lugar seguro", "Se reúnen más pruebas antes de avisar a alguien", "Se espera a que la persona pida ayuda por escrito"), 0, module=2),
        ),
    },
    {
        "slug": "acoso-tecnologico",
        "title": "Bienestar y Seguridad Digital",
        "description": "Recupera control sobre contenido, cuentas y evidencia sin aumentar la difusión.",
        "duration": 59,
        "learning_items": (
            _video(
                "digital-consentimiento-narrativo",
                "Antes de compartir: consentimiento y alcance digital",
                "Acompaña a Killa para comprender que recibir una foto, captura o contraseña no autoriza a usarla ni compartirla.",
                "La historia enseña que el consentimiento digital debe ser claro, específico, libre y reversible, y que cada reenvío crea una audiencia nueva.",
            ),
            _visual_lab(
                "Decide antes de compartir",
                "Aplica consentimiento, audiencia y reversibilidad a tres decisiones digitales.",
                "Recibir un archivo no concede permiso universal. Cada uso, audiencia y cambio de decisión requiere una respuesta concreta.",
                "Analiza tres situaciones nuevas y decide qué debe hacerse antes de publicar, ampliar una audiencia o mantener una copia.",
                (
                    {
                        "id": "foto-grupo",
                        "title": "Foto del grupo",
                        "prompt": "Una foto tomada para el chat interno se quiere publicar en una red abierta.",
                        "body": "Recibir una foto no autoriza cualquier uso: el permiso debe cubrir esa publicación concreta.",
                        "options": (
                            _option("preguntar-publicacion", "Preguntar si aceptan esa publicación.", "Comprueba un uso concreto antes de crear una copia pública.", recommended=True),
                            _option("publicar-por-chat", "Publicarla porque ya circuló en el chat.", "Una audiencia privada y una red abierta son usos diferentes."),
                        ),
                    },
                    {
                        "id": "audiencia-nueva",
                        "title": "Una audiencia diferente",
                        "prompt": "La publicación original era para compañeros, pero ahora se enviará a un grupo externo.",
                        "body": "Cada audiencia nueva necesita una decisión nueva; el permiso no viaja automáticamente con el archivo.",
                        "options": (
                            _option("consultar-audiencia", "Consultar de nuevo por la nueva audiencia.", "Permite decidir conociendo quién recibirá el contenido.", recommended=True),
                            _option("extender-permiso", "Usar el permiso anterior para cualquier grupo.", "El alcance cambió y la autorización anterior no cubre ese destino."),
                        ),
                    },
                    {
                        "id": "cambio-decision",
                        "title": "Cambio de decisión",
                        "prompt": "Después de aceptar una publicación, una persona pide retirarla.",
                        "body": "El consentimiento puede retirarse; actuar detiene nuevas copias y reduce la exposición futura.",
                        "options": (
                            _option("retirar-contenido", "Detener nuevos usos y retirar lo que todavía controlas.", "Respeta el cambio de decisión y reduce la difusión restante.", recommended=True),
                            _option("mantener-porque-acepto", "Mantenerla porque antes había dicho que sí.", "Una autorización anterior no elimina la posibilidad de retirarla."),
                        ),
                    },
                ),
                "Revisaste el permiso, la audiencia y la posibilidad de retirarlo antes de compartir.",
            ),
            _choice(
                "decision",
                "Publica con permiso",
                "Aplica las preguntas del consentimiento a una fotografía del grupo.",
                "Una copia puede salir del grupo original y ocultar un nombre no siempre protege la identidad. La ausencia de un no tampoco significa permiso.",
                "Recibes una fotografía de una reunión universitaria y quieres publicarla en otra red. ¿Qué haces primero?",
                (
                    _decision_path(
                        "publicar",
                        "Publicarla porque nadie dijo expresamente que no.",
                        "La imagen llega a otra audiencia y una persona pide retirarla porque nunca aceptó esa publicación.",
                        "La fotografía ya está visible. ¿Cómo recuperas control?",
                        (
                            _option("retirar-consultar", "Detener copias, retirar lo que controlas y consultar.", "Reduce la exposición y devuelve a cada persona una decisión que no tuvo.", recommended=True),
                            _option("esperar-queja", "Mantenerla hasta que todas las personas reclamen de manera individual.", "La responsabilidad no depende de que cada persona descubra y denuncie la publicación."),
                        ),
                        "Cuando falta permiso, la reparación empieza por detener la difusión y devolver la decisión.",
                    ),
                    _decision_path(
                        "preguntar",
                        "Preguntar a quienes aparecen si aceptan esa publicación.",
                        "Las personas conocen la red y la audiencia; una acepta solo para un grupo concreto y otra prefiere no aparecer.",
                        "¿Cómo respetas acuerdos diferentes en una misma fotografía?",
                        (
                            _option("ajustar-alcance", "Editarla, o no publicarla, hasta respetar cada decisión.", "Adapta la publicación al permiso real, no al permiso más amplio disponible.", recommended=True),
                            _option("usar-mayoria", "Publicar si la mayoría acepta y avisar después a quien no quería aparecer.", "El permiso de otras personas no reemplaza la decisión de quien puede ser identificado."),
                        ),
                        "El consentimiento se aplica por persona, contenido y audiencia; no se decide por mayoría.",
                        recommended=True,
                    ),
                    _decision_path(
                        "ocultar-nombre",
                        "Tapar los nombres que se ven y publicarla sin consultar.",
                        "El rostro, el lugar y el horario permiten reconocer a una persona aunque el nombre no aparezca.",
                        "Descubres que todavía se puede identificar a alguien. ¿Qué haces?",
                        (
                            _option("detener-verificar", "Pausar la publicación y preguntar por ese uso concreto.", "Comprueba el riesgo real de identificación y devuelve control sobre la publicación.", recommended=True),
                            _option("poner-filtro", "Añadir un filtro visual y asumir que la imagen ya es anónima.", "Un cambio estético no elimina necesariamente los datos que permiten reconocer a alguien."),
                        ),
                        "Anonimizar exige revisar el conjunto de pistas; ocultar un solo dato puede no ser suficiente.",
                    ),
                ),
            ),
            _item_activity(
                "matching",
                "El mapa del consentimiento digital",
                "Conecta cada condición del permiso con una situación concreta.",
                "Un sí solo sirve para el contenido, la audiencia y el momento acordados. El permiso puede retirarse y no viaja automáticamente con cada copia.",
                "Relaciona cada situación con la condición que debe comprobarse:",
                (
                    _item("claro", "La persona responde de forma expresa antes de publicar.", "El permiso no se deduce del silencio ni de haber enviado originalmente el archivo.", "check"),
                    _item("especifico", "La autorización indica contenido, propósito y audiencia.", "Aceptar un chat privado no equivale a permitir una publicación abierta.", "target"),
                    _item("libre", "Negarse no provoca castigo, presión ni pérdida de una oportunidad.", "Un sí obtenido por miedo o insistencia no refleja una decisión libre.", "boundary"),
                    _item("reversible", "La persona puede cambiar de opinión y detener nuevas copias.", "Retirar el permiso obliga a eliminar lo que todavía controlas y dejar de compartir.", "repeat"),
                ),
                "Completaste las cuatro condiciones del consentimiento digital.",
            ),
            _choice(
                "practice",
                "Responde cuando se retira el permiso",
                "Elige la acción que respeta un cambio de decisión sin discutirlo.",
                "Una autorización anterior no es permanente. Al retirarse, se detienen nuevas publicaciones y se actúa sobre las copias que todavía se controlan.",
                "Una persona que aceptó una publicación ayer pide retirarla hoy. ¿Qué haces?",
                (
                    _option("conservar", "Mantenerla porque ya había dado permiso y la publicación recibió reacciones.", "Las reacciones no vuelven permanente una autorización que fue retirada."),
                    _option("retirar", "Retirar la publicación, no enviarla más y confirmar que lo respetas.", "Aplica el carácter reversible del consentimiento sin exigir una justificación.", recommended=True),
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
                "Recuperar el acceso no termina al crear una nueva clave. Hay que cerrar puertas abiertas y preparar vías confiables para responder si vuelve a ocurrir.",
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
                "Construye un kit de recuperación",
                "Elige las herramientas necesarias para recuperar una cuenta sin entregar credenciales.",
                "Cuando aparece un acceso desconocido, el orden importa: usar un dispositivo confiable, proteger la cuenta que recupera las demás y conservar evidencia sin seguir difundiendo el incidente.",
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
            _application_puzzle(
                "Redacta un aviso seguro",
                "Combina tres piezas para reducir el riesgo de otras personas.",
                "Aplica la protección digital a un caso nuevo: comunica el hecho, indica una precaución y usa un canal conocido.",
                "En el chat del curso aparecen solicitudes extrañas enviadas desde tu perfil. Construye un aviso breve.",
                (
                    _application_slot("hecho", "Hecho", "Di qué detectaste sin compartir datos sensibles.", (
                        _option("actividad", "Detecté actividad que no reconozco.", "Informa el hecho sin inventar una causa.", recommended=True),
                        _option("fallo-total", "Mi cuenta falló por completo.", "Es impreciso y no explica el riesgo para los contactos."),
                    )),
                    _application_slot("cuidado", "Cuidado", "Indica una acción concreta para reducir el riesgo.", (
                        _option("no-abrir", "No abras solicitudes recientes.", "Da una precaución breve y útil.", recommended=True),
                        _option("enviar-codigo", "Envíame el código que recibas.", "Los códigos de acceso nunca deben compartirse."),
                    )),
                    _application_slot("canal", "Canal", "Explica cómo confirmar el aviso.", (
                        _option("canal-habitual", "Confirmaré por el canal habitual.", "Un canal conocido permite comprobar el mensaje.", recommended=True),
                        _option("otra-cuenta", "Te escribiré desde otra cuenta.", "Una cuenta desconocida no permite verificar la identidad."),
                    )),
                ),
                "Construiste un aviso que informa, protege y permite verificar.",
            ),
            _item_activity(
                "safety_plan",
                "Responde ante un acceso desconocido",
                "Ordena una recuperación aplicable a otra cuenta.",
                "Una alerta muestra un acceso que no reconoces. Evita equipos sospechosos y enlaces recibidos por mensaje.",
                "Ordena la respuesta desde la primera acción segura:",
                (
                    _item("acceso", "Usar un dispositivo confiable y proteger el correo principal.", "Cambia la clave desde la dirección oficial, no desde el enlace de una alerta sospechosa.", "lock"),
                    _item("sesiones", "Cerrar sesiones, revisar recuperación y activar un segundo factor.", "Elimina accesos y datos desconocidos antes de considerar terminada la recuperación.", "report"),
                    _item("copia", "Conservar evidencia y avisar a los contactos.", "Guarda alertas completas y advierte que no abran solicitudes recientes.", "document"),
                    _item("apoyo", "Con la evidencia lista, usar soporte oficial y pedir compañía.", "Un canal legítimo atiende el incidente y una persona de confianza ayuda a seguir los pasos con calma.", "support"),
                ),
                "Aplicaste una recuperación completa: acceso confiable, sesiones, evidencia y apoyo oficial.",
                privacy_note="Nunca escribas aquí contraseñas, usuarios, enlaces privados ni el contenido recibido.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué tres aspectos conviene revisar antes de compartir una imagen de otra persona?", ("El permiso, la audiencia y si puede retirarse", "La calidad, el tamaño y el formato del archivo", "La red, la hora y el número de seguidores"), 0, module=1),
            _quiz("Al recuperar una cuenta, ¿qué conviene proteger primero?", ("La cuenta en la que tienes más contactos", "El correo con el que recuperas las demás", "La red social donde llegó la primera alerta"), 1, module=2),
            _quiz("¿Qué completa una recuperación segura?", ("Cambiar la contraseña y volver a usarla con normalidad", "Crear otra cuenta y avisar que la anterior ya no sirve", "Cerrar sesiones, revisar recuperación y usar segundo factor"), 2, module=2),
            _quiz("Una fotografía se autorizó para un chat pequeño. ¿Puede reenviarse a otra red?", ("Sí, porque las personas ya aceptaron una vez", "Solo con permiso claro para esa nueva audiencia", "Sí, si antes se ocultan la fecha y el lugar"), 1, module=1),
            _quiz("Una persona retira hoy el permiso para una publicación que aceptó ayer. ¿Qué principio se aplica?", ("El consentimiento se puede retirar", "Lo aceptado ayer sigue siendo válido", "Decide quien hizo la publicación"), 0, module=1),
            _quiz("Descubres una copia no autorizada de una imagen. ¿Qué acción recupera control sin difundirla más?", ("Compartir el enlace para que más personas la denuncien", "No reenviarla, guardar evidencia y pedir que la retiren", "Borrar todos los mensajes para que no quede ningún rastro"), 1, module=1),
            _quiz("Llega una alerta con un enlace para cambiar la contraseña. ¿Cómo verificas sin exponerte?", ("Abres el enlace si el logotipo y el saludo son correctos", "Entras desde la aplicación o la dirección oficial", "Respondes al mensaje para preguntar si es verdadero"), 1, module=2),
            _quiz("Tras cambiar la clave, aparece una sesión que no reconoces. ¿Qué haces?", ("La dejas abierta unos días para saber quién es", "La cierras y revisas recuperación y segundo factor", "Cambias tu nombre visible para que no te encuentre"), 1, module=2),
            _quiz("Necesitas pedir soporte por una cuenta comprometida. ¿Qué información no debes enviar?", ("La fecha en la que empezó el problema", "Contraseñas y códigos de verificación", "El nombre del servicio que dejó de funcionar"), 1, module=2),
            _quiz("Una amenaza digital indica peligro inmediato fuera de línea. ¿Cuál es la prioridad?", ("Responder para ganar tiempo y conocer sus intenciones", "Buscar un lugar seguro y ayuda urgente", "Recuperar primero todas las cuentas afectadas"), 1, module=2),
        ),
    },
    {
        "slug": "acoso-vulnerabilidad",
        "title": "Respeto a la Diversidad e Identidad",
        "description": "Practica cómo responder a prejuicios, proteger la privacidad y buscar un trato digno.",
        "duration": 59,
        "learning_items": (
            _video(
                "diversidad-derechos-narrativo",
                "Diferencias con los mismos derechos",
                "Acompaña a Sam para reconocer barreras, estereotipos y diferencias de participación sin convertir una identidad en una suposición.",
                "La historia muestra que igualdad no siempre significa dar exactamente lo mismo: también implica accesibilidad, privacidad, turnos y oportunidades reales.",
            ),
            _visual_lab(
                "Elimina la barrera",
                "Elige ajustes que devuelven acceso, autonomía, participación y crédito.",
                "Dar exactamente lo mismo no siempre permite ejercer el mismo derecho. Resuelve cada barrera sin etiquetar ni revelar información privada.",
                "Analiza tres situaciones del campus y elige la acción que elimina una barrera sin hablar por otra persona ni revelar su identidad.",
                (
                    {
                        "id": "archivo-inaccesible",
                        "title": "El mismo archivo para todos",
                        "prompt": "El material se entrega como imagen y una estudiante no puede leerlo con su tecnología de apoyo.",
                        "body": "Igualdad de acceso puede requerir formatos distintos para usar el mismo contenido con autonomía.",
                        "options": (
                            _option("ofrecer-formato", "Entregar un formato accesible y preguntar si funciona.", "Corrige la barrera sin exigir información personal ni decidir por la estudiante.", recommended=True),
                            _option("mantener-igual", "Mantener la imagen porque todos recibieron lo mismo.", "Dar exactamente lo mismo no garantiza que todas las personas puedan utilizarlo."),
                        ),
                    },
                    {
                        "id": "tarea-asumida",
                        "title": "Una tarea asignada por apariencia",
                        "prompt": "El grupo asigna una función sin consultar porque supone qué puede hacer una persona.",
                        "body": "Preguntar preferencias y necesidades evita convertir una identidad o apariencia en una capacidad asumida.",
                        "options": (
                            _option("preguntar-preferencia", "Preguntar qué función prefiere y qué necesita para realizarla.", "Devuelve decisión y evita etiquetar capacidades.", recommended=True),
                            _option("decidir-proteger", "Elegir por ella para evitarle una tarea difícil.", "Una intención protectora también puede quitar autonomía y oportunidad."),
                        ),
                    },
                    {
                        "id": "idea-sin-credito",
                        "title": "Una idea que cambia de autor",
                        "prompt": "Interrumpen una propuesta y luego la celebran cuando otra persona la repite.",
                        "body": "Devolver el turno y reconocer la autoría repara participación sin revelar información privada.",
                        "options": (
                            _option("devolver-credito", "Devolver el turno y señalar quién propuso primero la idea.", "Repara participación y crédito con hechos observables.", recommended=True),
                            _option("explicar-identidad", "Revelar una identidad privada para demostrar que fue injusto.", "La privacidad no debe convertirse en el precio de obtener reconocimiento."),
                        ),
                    },
                ),
                "Quitaste tres barreras y devolviste acceso, decisión y crédito.",
            ),
            _choice(
                "decision",
                "Corrige una barrera sin etiquetar a nadie",
                "Aplica la enseñanza de hablar de la conducta y no de lo que una persona es.",
                "Describir hechos concretos permite corregir una barrera sin convertir la conversación en una pelea sobre intenciones.",
                "En una reunión interrumpen tres veces a una persona y otra recibe crédito al repetir su propuesta. ¿Qué harías?",
                (
                    _decision_path(
                        "etiquetar",
                        "Decir que todo el grupo es intolerante y terminar la reunión.",
                        "El grupo discute la etiqueta; las interrupciones y el crédito de la idea quedan sin corregir.",
                        "La conversación se desvió hacia las intenciones. ¿Cómo la vuelves reparable?",
                        (
                            _option("volver-hechos", "Nombrar las interrupciones y pedir turno y crédito.", "Centra la conversación en conductas que el grupo puede corregir ahora.", recommended=True),
                            _option("defender-etiqueta", "Reunir más calificativos para demostrar cómo es cada integrante.", "Discutir identidades del grupo no repara la participación perdida."),
                        ),
                        "Describir hechos y pedir un ajuste concreto facilita una reparación sin definir a las personas.",
                    ),
                    _decision_path(
                        "devolver-idea",
                        "Devolverle el turno y reconocer que la propuesta era suya.",
                        "Recupera el espacio para terminar y el grupo puede evaluar su propuesta con la autoría correcta.",
                        "¿Cómo evitas que la reparación dependa de intervenir cada vez?",
                        (
                            _option("acordar-regla", "Acordar turnos y una forma de señalar interrupciones.", "Convierte una corrección puntual en una práctica compartida de participación.", recommended=True),
                            _option("hablar-por-sam", "Responder siempre por esa persona para evitar que vuelvan a interrumpirle.", "Proteger sustituyendo su voz también reduce autonomía y participación."),
                        ),
                        "Una buena reparación devuelve participación y crea una regla que previene la repetición.",
                        recommended=True,
                    ),
                    _decision_path(
                        "explicar-identidad",
                        "Contar su información privada para demostrar por qué fue injusto.",
                        "La reunión conoce información que esa persona no decidió compartir y el foco sigue lejos de la conducta.",
                        "La información privada ya fue mencionada. ¿Cómo reparas sin ampliarla?",
                        (
                            _option("detener-consultar", "Reconocer el error y preguntar en privado qué necesita.", "Limita la exposición y le devuelve el control sobre cualquier paso posterior.", recommended=True),
                            _option("dar-contexto", "Explicar más detalles para que el grupo entienda por qué se reveló.", "Cada explicación amplía una divulgación que no era necesaria para corregir la barrera."),
                        ),
                        "La reparación de una revelación involuntaria limita la difusión y devuelve control a la persona.",
                    ),
                ),
            ),
            _item_activity(
                "matching",
                "De la barrera al ajuste concreto",
                "Conecta cada barrera con una respuesta que devuelve participación.",
                "Nadie necesita demostrar una identidad para pedir acceso. La respuesta se centra en el formato, el turno, el crédito y la oportunidad que deben corregirse.",
                "Relaciona cada barrera con el ajuste correspondiente:",
                (
                    _item("formato", "Un documento no funciona con tecnología de apoyo.", "Entregar un formato accesible permite usar el mismo contenido con autonomía.", "document"),
                    _item("interrupcion", "Una persona pierde el turno varias veces durante la reunión.", "Moderación de turnos y tiempo para terminar devuelven participación real.", "chat"),
                    _item("credito", "Alguien recibe reconocimiento por una idea ajena.", "Nombrar la autoría devuelve crédito sin revelar información personal.", "opportunity"),
                    _item("suposicion", "Asignan una tarea basándose en apariencia, origen o discapacidad.", "Preguntar preferencias evita convertir una identidad en una limitación asumida.", "person"),
                ),
                "Relacionaste barreras con ajustes concretos sin pedir datos privados ni etiquetar a nadie.",
            ),
            _choice(
                "practice",
                "Pregunta antes de asumir",
                "Elige una forma de organizar tareas que respete preferencias y capacidades reales.",
                "Una intención amable también puede crear una barrera si decide por otra persona. Preguntar abre opciones sin exigir explicaciones personales.",
                "El equipo debe distribuir presentaciones, investigación y diseño. ¿Cómo comienza?",
                (
                    _option("asignar", "Asignar a un compañero la tarea más sencilla para evitarle dificultades.", "Decidir sin preguntar convierte una suposición en una limitación impuesta."),
                    _option("preguntar", "Presentar las tareas y preguntar qué prefiere y necesita cada persona.", "Distribuye oportunidades mediante preferencias expresadas y necesidades concretas, no mediante estereotipos.", recommended=True),
                    _option("exigir", "Pedir a un compañero que explique su información personal antes de elegir un rol.", "La participación no requiere revelar diagnósticos, identidad u otros datos sensibles."),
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
                "Una reparación concreta es distinta de una intervención que habla por otra persona o revela información personal.",
                "Coloca cada tarjeta en «Repara participación» o «Aumenta exposición»:",
                (
                    _category("repara", "Repara participación", "Devuelve palabra, crédito, acceso u oportunidad."),
                    _category("expone", "Aumenta exposición", "Usa información personal o reemplaza la voz de la persona."),
                ),
                (
                    _item("palabra", "Permitir que termine su idea", "Corrige la interrupción en el mismo momento.", "opportunity", "repara"),
                    _item("credito", "Nombrar quién propuso el aporte", "Devuelve autoría sin explicar información privada.", "balance", "repara"),
                    _item("historia", "Contar su historia personal al grupo", "La intención de defender no autoriza revelar datos confiados.", "broadcast", "expone"),
                    _item("decidir", "Elegir el siguiente paso sin preguntarle", "Sustituye su voz y puede imponer consecuencias no deseadas.", "report", "expone"),
                ),
                "Diferenciaste una reparación que devuelve participación de una intervención que vuelve a quitar protagonismo.",
            ),
            _item_activity(
                "toolkit",
                "Construye un kit de apoyo",
                "Elige herramientas que corrigen la conducta sin revelar información ni decidir por otra persona.",
                "El apoyo no consiste en hablar más fuerte que la persona afectada. Primero interrumpe la conducta cuando sea seguro; después pregunta en privado y repara el acceso o reconocimiento perdido.",
                "Selecciona únicamente las herramientas que pertenecen al kit de apoyo:",
                (
                    _item("devolver-turno", "Devolver la palabra", "Interrumpe la conducta sin exigir que la persona afectada eduque al grupo.", "opportunity", recommended=True),
                    _item("privacidad", "Proteger la información confiada", "Defender no autoriza revelar identidad, diagnóstico u origen.", "lock", recommended=True),
                    _item("preguntar", "Preguntar en privado qué apoyo desea", "La persona conserva voz sobre los siguientes pasos.", "chat", recommended=True),
                    _item("reparar", "Devolver crédito, acceso u oportunidad", "Corrige la consecuencia y reduce la repetición.", "balance", recommended=True),
                    _item("explicar", "Explicar al grupo la identidad de la persona", "Convierte información privada en una exposición que no eligió.", "broadcast", recommended=False),
                ),
                "Construiste un kit que devuelve participación, protege privacidad, consulta y repara.",
            ),
            _application_puzzle(
                "Devuelve la participación",
                "Combina una observación, una reparación y un criterio justo.",
                "Aplica el aprendizaje en otra reunión: corrige la conducta sin etiquetar, exponer ni reemplazar a nadie.",
                "Una propuesta queda interrumpida y el grupo cambia de tema. Construye una intervención breve.",
                (
                    _application_slot("hecho", "Hecho", "Nombra lo observable, no a la persona.", (
                        _option("interrumpida", "La propuesta quedó interrumpida.", "Señala la conducta concreta.", recommended=True),
                        _option("siempre", "Siempre haces lo mismo.", "Una acusación general desvía la conversación."),
                    )),
                    _application_slot("reparacion", "Reparación", "Devuelve una oportunidad concreta.", (
                        _option("escuchar", "Volvamos a escucharla completa.", "Restituye el turno sin hablar por nadie.", recommended=True),
                        _option("explicar", "Yo la explicaré por ella.", "Reemplaza la voz que se busca recuperar."),
                    )),
                    _application_slot("criterio", "Criterio", "Centra la atención en el aporte.", (
                        _option("idea", "Evaluemos la idea, no a la persona.", "Protege la participación y la privacidad.", recommended=True),
                        _option("historia", "Contaré su historia para ayudar.", "Ayudar no autoriza revelar información personal."),
                    )),
                ),
                "Construiste una intervención que observa, repara y protege la voz propia.",
            ),
            _item_activity(
                "safety_plan",
                "Repara una oportunidad de participación",
                "Ordena una intervención para un caso nuevo.",
                "En un proyecto, una estudiante queda fuera de una decisión. La respuesta comienza con un hecho observable y termina reparando la oportunidad.",
                "Ordena una intervención que proteja la privacidad:",
                (
                    _item("hechos", "Nombrar la conducta observable y devolver el turno.", "Habla de la interrupción o comentario, no de una etiqueta sobre quien lo realizó.", "observe"),
                    _item("privado", "Preguntar en privado si quiere hablar o prefiere espacio.", "Escucha sin interrogar ni pedir datos personales.", "chat"),
                    _item("acompanamiento", "Si quiere hablar, preguntar qué apoyo desea y respetarlo.", "La persona decide si necesita compañía, información, un canal o ninguna acción adicional.", "support"),
                    _item("reparacion", "Acordar con el grupo un cambio para que no se repita.", "La reparación se completa cuando el grupo cambia la forma de participar.", "compass"),
                ),
                "Aplicaste una ruta que observa, consulta, respeta y repara.",
                privacy_note="No registres aquí diagnósticos, identidad, orientación, origen ni otros datos sensibles.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué relación hay entre igualdad y acceso?", ("La igualdad consiste en dar siempre lo mismo a todos", "Un mismo derecho puede necesitar apoyos distintos", "El acceso depende del esfuerzo de quien lo necesita"), 1, module=1),
            _quiz("¿Cómo se apoya sin quitar protagonismo?", ("Preguntando en privado qué desea y respetándolo", "Contando su historia para convencer al grupo", "Presentando una queja sin esperar su respuesta"), 0, module=2),
            _quiz("El grupo atribuye a otra persona una idea de Luna. ¿Qué frase devuelve el crédito sin exponerla?", ("Siempre le quitan las ideas por ser como es", "Esa idea la propuso Luna; sigamos desde ahí", "Luna no lo dice porque tiene un diagnóstico"), 1, module=2),
            _quiz("Una actividad ofrece el mismo material, pero una estudiante no puede acceder a su formato. ¿Qué muestra esto?", ("Que dar lo mismo a todos no garantiza participar", "Que la estudiante debe resolverlo por su cuenta", "Que cambiar el formato sería darle una ventaja"), 0, module=1),
            _quiz("Alguien supone capacidades o intereses por la identidad de una persona. ¿Qué criterio ayuda a reconocer el problema?", ("La suposición reemplaza la voz de la persona", "Solo importa si había intención de ofender", "Solo cuenta si el comentario fue por escrito"), 0, module=1),
            _quiz("Un compañero quiere apoyar a alguien y conoce información sensible. ¿Qué debe hacer antes de compartirla?", ("Preguntarle en privado qué puede contar y a quién", "Explicarla al grupo para que todos comprendan mejor", "Contarla sin decir su nombre ni dar más detalles"), 0, module=2),
            _quiz("Durante un trabajo grupal interrumpen varias veces a la misma persona. ¿Qué intervención es concreta y respetuosa?", ("No había terminado; escuchemos su propuesta", "Ustedes siempre discriminan a todo el mundo", "Mejor explico yo lo que esa persona quiso decir"), 0, module=2),
            _quiz("La persona afectada pide que no se presente una queja todavía. No existe peligro inmediato. ¿Qué apoyo conserva su protagonismo?", ("Explorar opciones y respetar su ritmo", "Presentar la queja en secreto para protegerla", "Contar el caso al curso para conseguir respaldo"), 0, module=2),
            _quiz("Una publicación revela un dato sensible sin permiso. ¿Qué reparación es adecuada?", ("Retirarla, frenar las copias y consultar cómo reparar", "Cambiar el título y mantenerla junto a una disculpa", "Pedir a la persona que aclare el dato en público"), 0, module=2),
            _quiz("Una exclusión incluye una amenaza inmediata contra una persona. ¿Qué debe priorizarse?", ("Aclarar primero qué quiso decir quien amenaza", "La seguridad, la ayuda urgente y el apoyo elegido", "Reunir los testimonios del grupo antes de actuar"), 1, module=2),
        ),
    },
    {
        "slug": "fundamentos-preventivos",
        "title": "Autocuidado y Prevención Digital",
        "description": "Reconoce intentos de engaño y protege tus cuentas y tu privacidad antes de una situación difícil.",
        "duration": 59,
        "learning_items": (
            _video(
                "prevencion-phishing-narrativo",
                "Cómo detectar un mensaje de phishing antes de abrirlo",
                "Acompaña a Diego para reconocer urgencia, remitentes alterados, enlaces ocultos, archivos inesperados y solicitudes de credenciales.",
                "La historia propone una rutina de diez segundos: detenerse, revisar, entrar por el canal conocido y reportar sin reenviar el mensaje.",
            ),
            _visual_lab(
                "Verifica antes de actuar",
                "Elige comprobaciones independientes frente a remitentes, urgencias y solicitudes sospechosas.",
                "La apariencia de un mensaje puede copiarse. Una verificación segura usa direcciones y canales conocidos, no los datos proporcionados por la alerta.",
                "Resuelve tres alertas digitales. Elige una comprobación independiente sin abrir enlaces ni entregar datos al propio mensaje.",
                (
                    {
                        "id": "dominio-alterado",
                        "title": "Un dominio casi idéntico",
                        "prompt": "Un correo con logotipo universitario llega desde una dirección que cambia una letra del dominio.",
                        "body": "El nombre visible no verifica el origen; comparar la dirección completa revela cambios pequeños pero decisivos.",
                        "options": (
                            _option("comparar-dominio", "Comparar el remitente con una dirección oficial ya conocida.", "Comprueba el origen sin depender de datos incluidos en el mensaje.", recommended=True),
                            _option("confiar-logotipo", "Confiar porque el diseño y la firma parecen oficiales.", "La apariencia puede copiarse y no demuestra quién envió el correo."),
                        ),
                    },
                    {
                        "id": "bloqueo-urgente",
                        "title": "Cuenta bloqueada en diez minutos",
                        "prompt": "El mensaje exige iniciar sesión de inmediato desde un botón para evitar un supuesto bloqueo.",
                        "body": "La urgencia busca reducir la comprobación; entrar por una dirección conocida separa la alerta del enlace recibido.",
                        "options": (
                            _option("abrir-portal", "Cerrar el mensaje y entrar al portal escribiendo la dirección conocida.", "Verifica la cuenta por un canal independiente.", recommended=True),
                            _option("usar-boton", "Usar el botón para resolverlo antes de que termine el plazo.", "Actuar bajo el plazo impuesto entrega el control al propio mensaje sospechoso."),
                        ),
                    },
                    {
                        "id": "codigo-verificacion",
                        "title": "Solicitud de un código",
                        "prompt": "Un supuesto soporte pide por chat el código que acaba de llegar al teléfono.",
                        "body": "Una contraseña o código de verificación autoriza accesos; soporte legítimo no necesita que lo compartas.",
                        "options": (
                            _option("no-compartir", "No compartirlo y contactar soporte desde el portal oficial.", "Protege el segundo factor y permite comprobar la solicitud por separado.", recommended=True),
                            _option("enviar-codigo", "Enviarlo porque la persona conoce tu nombre y carrera.", "Datos personales visibles no prueban identidad y el código puede abrir tu cuenta."),
                        ),
                    },
                ),
                "Comprobaste cada mensaje por una vía independiente antes de actuar.",
            ),
            _choice(
                "decision",
                "Elige la comprobación independiente",
                "Aplica la rutina de verificación al supuesto bloqueo de una cuenta universitaria.",
                "Lo seguro es cerrar el mensaje y entrar desde una dirección conocida, o llamar al número oficial; nunca usar los datos de contacto incluidos en el mensaje sospechoso.",
                "Recibes un correo que anuncia el bloqueo inmediato de tu cuenta y ofrece un botón para iniciar sesión. ¿Qué haces?",
                (
                    _decision_path(
                        "abrir-enlace",
                        "Abrir el enlace porque el logotipo y la redacción parecen correctos.",
                        "La página solicita contraseña y código de verificación; su apariencia no permite comprobar quién la controla.",
                        "Abriste el enlace. ¿Qué haces antes de entregar información?",
                        (
                            _option("cerrar-verificar", "Cerrar la página y entrar por la dirección oficial.", "Corta el recorrido del mensaje y verifica el aviso en un canal independiente.", recommended=True),
                            _option("probar-clave", "Ingresar la contraseña para ver si la página muestra un error real.", "Probar credenciales ya las entrega; el resultado visible puede ser parte del engaño."),
                        ),
                        "Abrir no obliga a continuar: detenerse antes de entregar datos todavía protege la cuenta.",
                    ),
                    _decision_path(
                        "canal-oficial",
                        "Cerrar el mensaje y entrar escribiendo la dirección oficial.",
                        "El portal funciona con normalidad y soporte confirma que el correo no pertenece a la universidad.",
                        "La amenaza era falsa. ¿Qué acción ayuda a proteger a más personas?",
                        (
                            _option("reportar-canal", "Reportarlo por el canal institucional sin difundirlo.", "Permite bloquear la campaña y advertir con información verificable.", recommended=True),
                            _option("responder-remitente", "Responder al correo para avisar que descubriste el engaño.", "Responder confirma que la cuenta está activa y mantiene el contacto con el atacante."),
                        ),
                        "Verificar por separado resuelve tu duda; reportar por el canal correcto ayuda a contener el riesgo.",
                        recommended=True,
                    ),
                    _decision_path(
                        "reenviar",
                        "Reenviar el correo al grupo para preguntar si a alguien más le funciona.",
                        "Otra persona abre el botón desde el mensaje reenviado y la campaña alcanza a más cuentas.",
                        "El mensaje ya circula en el grupo. ¿Cómo detienes la cadena?",
                        (
                            _option("alertar-reportar", "Pedir que no lo abran, borrar el reenvío y reportarlo.", "Reduce nuevas aperturas y lleva la evidencia a quien puede actuar.", recommended=True),
                            _option("seguir-consultando", "Reenviarlo a más grupos hasta encontrar a alguien que sepa si es real.", "Cada copia aumenta la exposición y no reemplaza una comprobación oficial."),
                        ),
                        "Consultar no requiere propagar el contenido peligroso: se verifica y reporta en un canal conocido.",
                    ),
                ),
            ),
            _item_activity(
                "matching",
                "Señal y comprobación segura",
                "Conecta cada señal del mensaje con una forma de verificarla fuera del propio correo.",
                "No se descubre si un mensaje es verdadero haciendo clic. Se usa información conocida y canales separados para comprobar cada detalle.",
                "Relaciona cada señal con la comprobación adecuada:",
                (
                    _item("remitente", "La dirección cambia una letra del dominio institucional.", "Compararla con una dirección oficial guardada revela la diferencia que el nombre visible intenta ocultar.", "review"),
                    _item("urgencia", "El mensaje amenaza con cerrar la cuenta en pocos minutos.", "Entrar directamente al portal conocido permite comprobar si existe una alerta real sin actuar bajo presión.", "pause"),
                    _item("enlace", "El botón muestra un texto oficial, pero apunta a otro sitio.", "Previsualizar el destino sin abrirlo ayuda a detectar un dominio distinto.", "connect"),
                    _item("solicitud", "Pide contraseña, código o aprobación de segundo factor.", "Un canal oficial nunca necesita que compartas estos secretos por correo o chat.", "key"),
                ),
                "Relacionaste cada señal de engaño con comprobaciones que no dependen del mensaje sospechoso.",
            ),
            _choice(
                "practice",
                "Reporta sin ampliar el engaño",
                "Elige la acción que informa del mensaje sin crear nuevas copias entre estudiantes.",
                "Reportar no es lo mismo que reenviar. Lo seguro es usar la función institucional o contactar a soporte desde un canal conocido.",
                "Varias personas reciben el mismo correo sospechoso. ¿Qué haces?",
                (
                    _option("grupo", "Reenviarlo al chat del curso para preguntar quién ya hizo clic.", "El reenvío multiplica enlaces y archivos que pueden seguir causando daño."),
                    _option("oficial", "Reportarlo desde el portal oficial, sin abrir enlaces ni archivos.", "Informa a quien puede investigar y evita ampliar la distribución del mensaje.", recommended=True),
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
                "Clasifica una revisión mensual de seguridad",
                "Distingue las tareas que limpian accesos de las que preparan la recuperación de una cuenta.",
                "Las protecciones envejecen: quedan sesiones antiguas, cambian teléfonos y se acumulan permisos. Hay que revisar tanto las puertas abiertas como las vías de recuperación.",
                "Coloca cada tarjeta en «Limpiar accesos» o «Preparar recuperación»:",
                (
                    _category("acceso", "Limpiar accesos", "Cierra sesiones y permisos que ya no necesitas."),
                    _category("recuperacion", "Preparar recuperación", "Comprueba datos y respaldos antes de necesitarlos."),
                ),
                (
                    _item("sesiones", "Cerrar dispositivos que ya no se usan", "Reduce accesos antiguos desde la configuración oficial.", "sessions", "acceso"),
                    _item("permisos", "Retirar aplicaciones innecesarias", "Evita que servicios antiguos conserven acceso.", "stop", "acceso"),
                    _item("datos", "Confirmar correo y teléfono de recuperación", "Comprueba que las vías propias siguen funcionando.", "support", "recuperacion"),
                    _item("codigos", "Guardar códigos de respaldo separados", "Permite volver a entrar si el teléfono principal no está disponible.", "document", "recuperacion"),
                ),
                "Clasificaste las tareas que limpian los accesos y las que preparan una recuperación segura.",
            ),
            _item_activity(
                "toolkit",
                "Construye un kit preventivo",
                "Elige las herramientas que forman una protección cotidiana sostenible.",
                "No hace falta memorizar veinte variaciones de una clave: basta un sistema con credenciales únicas, recuperación actualizada y revisiones breves.",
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
            _application_puzzle(
                "Responde a una alerta inesperada",
                "Construye una reacción segura en tres decisiones.",
                "Aplica la rutina preventiva a una alerta nueva: detener, verificar por cuenta propia y revisar el acceso.",
                "Recibes varias solicitudes de inicio de sesión que no comenzaste. Construye tu respuesta.",
                (
                    _application_slot("detener", "Primera acción", "Decide qué hacer con la solicitud.", (
                        _option("rechazar", "Rechazo la solicitud.", "Evita autorizar un acceso desconocido.", recommended=True),
                        _option("aceptar", "Acepto para detenerla.", "Aceptar puede conceder el acceso."),
                    )),
                    _application_slot("verificar", "Comprobación", "Entra por una vía independiente.", (
                        _option("direccion-oficial", "Entro desde la dirección oficial.", "Evita depender de enlaces inesperados.", recommended=True),
                        _option("enlace-alerta", "Uso el enlace de la alerta.", "El enlace podría llevar a una página falsa."),
                    )),
                    _application_slot("revisar", "Protección", "Comprueba si existe otro acceso.", (
                        _option("sesiones", "Reviso sesiones y protejo la clave.", "Cierra puertas abiertas y fortalece el acceso.", recommended=True),
                        _option("compartir-codigo", "Comparto el código con el grupo.", "Los códigos de verificación son privados."),
                    )),
                ),
                "Construiste una respuesta preventiva: rechazar, verificar y revisar.",
            ),
            _item_activity(
                "safety_plan",
                "Configura una cuenta nueva con protección",
                "Ordena una configuración sostenible y reutilizable.",
                "Preparar una cuenta antes de una alerta reduce decisiones impulsivas y no necesita ocupar todo el día.",
                "Ordena la construcción de un sistema preventivo:",
                (
                    _item("claves", "Crear una clave única y guardarla en un gestor confiable.", "Una frase maestra fuerte reemplaza las variaciones repetidas entre servicios.", "lock"),
                    _item("factor", "Activar el segundo factor y guardar sus códigos aparte.", "Una contraseña robada deja de ser suficiente y existe una vía de recuperación separada.", "support"),
                    _item("recuperacion", "Con ambas barreras listas, comprobar los datos de recuperación.", "Comprueba que el correo, el teléfono y la copia de respaldo funcionan antes de necesitarlos.", "university"),
                    _item("revision", "Revisar sesiones, permisos y actualizaciones cada mes.", "Una rutina breve permite cerrar accesos antiguos y mantener el sistema vigente.", "emergency"),
                ),
                "Aplicaste un sistema preventivo: claves únicas, segunda barrera, recuperación y revisión.",
                privacy_note="No escribas aquí contraseñas, códigos, correos de recuperación ni datos de tus dispositivos.",
            ),
        ),
        "quiz": (
            _quiz("¿Qué cuatro elementos forman la revisión rápida de un mensaje?", ("Color, longitud, saludo y firma", "Remitente, urgencia, enlace y solicitud", "Fecha, tamaño, idioma y número de archivos"), 1, module=1),
            _quiz("¿Qué evita que una filtración abra varias cuentas?", ("Usar claves únicas y guardarlas en un gestor", "Cambiar un número de la misma clave en cada sitio", "Usar una sola clave, larga y difícil de adivinar"), 0, module=2),
            _quiz("¿Qué debe hacerse con una solicitud de segundo factor no iniciada?", ("Aceptarla una vez para que dejen de llegar avisos", "Compartir el código con soporte para que lo revise", "Rechazarla y revisar la cuenta en el sitio oficial"), 2, module=2),
            _quiz("Un mensaje crea urgencia y pide iniciar sesión desde un enlace acortado. ¿Qué señal exige detenerse?", ("La urgencia junto a un enlace que oculta su destino", "Que el mensaje llegue fuera del horario de clases", "Que el mensaje termine con una firma demasiado larga"), 0, module=1),
            _quiz("El remitente parece conocido, pero una letra del dominio cambió. ¿Cómo verificas?", ("Respondes al mismo mensaje y pides que lo confirme", "Le preguntas por el canal que usan siempre", "Abres el archivo para comprobar si el logotipo es real"), 1, module=1),
            _quiz("Recibes un archivo inesperado de una cuenta conocida. ¿Qué decisión reduce el riesgo?", ("Abrirlo sin conexión para que no pueda dañar nada", "Confirmar por otro canal antes de descargarlo", "Reenviarlo a una amistad para que lo pruebe antes"), 1, module=1),
            _quiz("¿Dónde conviene guardar los códigos de recuperación del segundo factor?", ("En una copia separada y protegida", "En el chat donde guardas las claves", "En una nota abierta del mismo teléfono"), 0, module=2),
            _quiz("Una aplicación antigua conserva acceso a tu cuenta. ¿Qué rutina permite detectarlo?", ("Revisar cada mes las sesiones y los permisos", "Cambiar cada mes la foto y el nombre visible", "Cerrar siempre la ventana del navegador al salir"), 0, module=2),
            _quiz("Hiciste clic en un enlace sospechoso, pero aún controlas la cuenta. ¿Qué haces primero?", ("Esperas unos días para ver si ocurre algo extraño", "Cambias la clave en un equipo confiable y revisas sesiones", "Respondes al mensaje para pedir que borren todos tus datos"), 1, module=2),
            _quiz("Un mensaje amenaza con consecuencias inmediatas si no compartes un código. ¿Qué respuesta aplica la rutina preventiva?", ("No compartirlo y verificar por el canal oficial", "Enviar el código y cambiar la contraseña después", "Pedir más tiempo para decidir si envías el código"), 0, module=1),
        ),
    },
)
