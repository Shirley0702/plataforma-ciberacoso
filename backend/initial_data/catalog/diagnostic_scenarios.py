"""Escenarios del instrumento de orientación preventiva frente al ciberacoso.

Mide seis dimensiones (ver `DiagnosticDimension`) con tres escenarios cada una.
Todos preguntan qué haría la persona y ofrecen los cuatro valores de la escala
ordinal: 0 (respuesta que protege), 1 (protege solo en parte), 2 (deja que la
situación siga) y 3 (aumenta el riesgo o el daño). Cada escenario se relaciona
además con el curso que trabaja ese tema. El orden de los valores cambia entre
preguntas y ni la dimensión ni el valor se muestran al participante.
"""

DIAGNOSTIC_SCENARIOS = (
    {
        "dimension": "warning_signs",
        "unit_slug": "acoso-horizontal",
        "text": "Desde hace tres semanas, varias cuentas comentan con burlas todo lo que publica una compañera. ¿Cómo lo interpretas?",
        "options": (
            ("Son bromas del grupo: si le molestara, ya lo habría dicho.", 2),
            ("Es ciberacoso: se repite, participan varias personas y le hace daño.", 0),
            ("Es algo raro, pero esperaría a que aparezca una amenaza para preocuparme.", 1),
            ("Quien publica en redes tiene que aguantar esos comentarios.", 3),
        ),
    },
    {
        "dimension": "online_coexistence",
        "unit_slug": "acoso-vulnerabilidad",
        "text": "En el chat del curso, alguien se burla del acento de un compañero y otros reaccionan con risas. ¿Qué haces?",
        "options": (
            ("Escribo que ese comentario no va y retomo el tema del chat.", 0),
            ("No digo nada, porque el chat no es mío.", 2),
            ("Reacciono con una risa para no quedar fuera del grupo.", 3),
            ("No reacciono, y después le digo a un amigo que me pareció mal.", 1),
        ),
    },
    {
        "dimension": "privacy",
        "unit_slug": "fundamentos-preventivos",
        "text": "Recibes un mensaje de «soporte de la universidad» que pide el código que acaba de llegar a tu teléfono. ¿Qué haces?",
        "options": (
            ("Lo envío, porque el mensaje tiene el logotipo oficial.", 3),
            ("Pido que me demuestren quiénes son y, si me convencen, lo envío.", 2),
            ("No lo comparto y consulto por el canal oficial que ya conozco.", 0),
            ("Ignoro el mensaje y no reviso nada más.", 1),
        ),
    },
    {
        "dimension": "help_seeking",
        "unit_slug": "acoso-horizontal",
        "text": "Llevas días recibiendo mensajes que te hacen sentir mal. ¿Qué es lo más probable que hagas?",
        "options": (
            ("Se lo cuento a alguien solo si empieza a afectar mis estudios.", 1),
            ("Guardo los mensajes y se lo cuento a alguien de confianza.", 0),
            ("Contesto en el mismo tono hasta que se cansen.", 3),
            ("Me lo guardo, para no preocupar a nadie.", 2),
        ),
    },
    {
        "dimension": "exposure",
        "unit_slug": "acoso-tecnologico",
        "text": "Vas a publicar una foto tuya en un lugar al que vas todas las semanas. ¿Qué haces antes?",
        "options": (
            ("La publico con la ubicación, para que se vea dónde estoy.", 3),
            ("La publico como siempre: mi cuenta ya la ven muchas personas.", 2),
            ("Quito la ubicación, aunque no reviso quién puede verla.", 1),
            ("Quito la ubicación y elijo quién puede verla.", 0),
        ),
    },
    {
        "dimension": "own_conduct",
        "unit_slug": "acoso-tecnologico",
        "text": "Te reenvían la captura de una conversación privada de un compañero. ¿Qué haces con ella?",
        "options": (
            ("La comento con mis amigos, sin decir de quién es.", 2),
            ("La borro y pido que no la sigan enviando.", 0),
            ("La paso a otro grupo, porque ya la vio mucha gente.", 3),
            ("La dejo en mi teléfono y no digo nada.", 1),
        ),
    },
    {
        "dimension": "warning_signs",
        "unit_slug": "acoso-vertical",
        "text": "Un profesor escribe por la noche a una estudiante y le dice que su nota depende de que le conteste. ¿Qué piensas?",
        "options": (
            ("Es una señal de alerta: usa su autoridad para presionarla.", 0),
            ("Es exigente, y ella debería contestarle para no tener problemas.", 3),
            ("Me parece incómodo, pero solo sería grave si la insulta.", 1),
            ("Es normal que algunos profesores escriban a cualquier hora.", 2),
        ),
    },
    {
        "dimension": "online_coexistence",
        "unit_slug": "acoso-horizontal",
        "text": "No estás de acuerdo con lo que un compañero publicó en el grupo de la carrera. ¿Cómo respondes?",
        "options": (
            ("Le contesto con ironía, para que los demás se den cuenta.", 2),
            ("Explico mi opinión sobre el tema, sin hablar de su persona.", 0),
            ("Le escribo lo que pienso de él y etiqueto a otros.", 3),
            ("Respondo molesto y luego lo borro.", 1),
        ),
    },
    {
        "dimension": "privacy",
        "unit_slug": "fundamentos-preventivos",
        "text": "¿Cómo manejas las contraseñas de tus cuentas?",
        "options": (
            ("Uso la misma en casi todas, para no olvidarla.", 2),
            ("Uso claves distintas y activo la verificación en dos pasos.", 0),
            ("Alguien cercano conoce mis claves, por confianza.", 3),
            ("Uso claves distintas solo en las cuentas importantes.", 1),
        ),
    },
    {
        "dimension": "help_seeking",
        "unit_slug": "acoso-vertical",
        "text": "Un docente te presiona por mensajes y no sabes si denunciar. ¿Qué haces primero?",
        "options": (
            ("Espero a que termine el semestre para no tener problemas.", 2),
            ("Busco en internet qué hicieron otras personas en mi lugar.", 1),
            ("Acepto lo que pide para que me deje en paz.", 3),
            ("Pregunto en bienestar estudiantil qué opciones tengo.", 0),
        ),
    },
    {
        "dimension": "exposure",
        "unit_slug": "acoso-tecnologico",
        "text": "Una persona que solo conoces por redes te pide una foto íntima y promete borrarla. ¿Qué haces?",
        "options": (
            ("No la envío y, si insiste, la bloqueo.", 0),
            ("Le digo que después, para que no se enoje.", 2),
            ("La envío sin mostrar la cara.", 3),
            ("No la envío, aunque sigo la conversación como si nada.", 1),
        ),
    },
    {
        "dimension": "own_conduct",
        "unit_slug": "acoso-horizontal",
        "text": "Hiciste un sticker con la foto de una amiga y te pide que lo quites. ¿Qué haces?",
        "options": (
            ("Le explico que es una broma y lo sigo usando.", 2),
            ("Dejo de usarlo, pero no aviso a quienes ya lo tienen.", 1),
            ("Lo borro, me disculpo y pido a los demás que lo borren.", 0),
            ("Lo comparto más, porque su reacción es graciosa.", 3),
        ),
    },
    {
        "dimension": "warning_signs",
        "unit_slug": "acoso-vulnerabilidad",
        "text": "Un estudiante deja de participar en las clases virtuales después de que se burlaran de su discapacidad en un chat. ¿Qué te llama la atención?",
        "options": (
            ("Que cambió su conducta: puede necesitar apoyo.", 0),
            ("Que exagera, porque fue un solo chat.", 3),
            ("Que tal vez tiene otros problemas y prefiere estar solo.", 2),
            ("Que está más callado, aunque esperaría a ver si se le pasa.", 1),
        ),
    },
    {
        "dimension": "online_coexistence",
        "unit_slug": "acoso-vertical",
        "text": "Coordinas un proyecto y un integrante no contesta los mensajes un domingo. ¿Qué haces?",
        "options": (
            ("Le escribo varias veces hasta que responda.", 2),
            ("Le escribo una vez más y espero.", 1),
            ("Aviso en el grupo que lo sacaré si no contesta.", 3),
            ("Espero al lunes y acordamos un horario para escribirnos.", 0),
        ),
    },
    {
        "dimension": "privacy",
        "unit_slug": "acoso-tecnologico",
        "text": "Tu pareja te pide la contraseña de tus redes «como prueba de confianza». ¿Qué haces?",
        "options": (
            ("Se la doy para evitar una pelea.", 3),
            ("No se la doy y le explico que la confianza no necesita claves.", 0),
            ("Dejo que revise mi teléfono cuando quiera, pero sin darle la clave.", 2),
            ("Cambio de tema y no se la doy.", 1),
        ),
    },
    {
        "dimension": "help_seeking",
        "unit_slug": "acoso-vulnerabilidad",
        "text": "Una amiga te cuenta que la atacan en redes por su origen y te pide que no se lo digas a nadie. ¿Qué haces?",
        "options": (
            ("Le aconsejo que cierre sus cuentas y se olvide.", 2),
            ("La escucho, pero no sé qué más ofrecerle.", 1),
            ("La escucho, le pregunto qué necesita y le propongo buscar apoyo con ella.", 0),
            ("Escribo a quienes la atacan para defenderla.", 3),
        ),
    },
    {
        "dimension": "exposure",
        "unit_slug": "fundamentos-preventivos",
        "text": "Una cuenta que no conoces, con amigos en común, quiere seguirte. ¿Qué haces?",
        "options": (
            ("La acepto si tenemos amigos en común.", 2),
            ("La acepto siempre: me gusta tener más seguidores.", 3),
            ("Reviso el perfil y, si no la conozco, no la acepto.", 0),
            ("La acepto, aunque le oculto algunas historias.", 1),
        ),
    },
    {
        "dimension": "own_conduct",
        "unit_slug": "acoso-vulnerabilidad",
        "text": "Escribiste un comentario sobre el cuerpo de alguien y ves que se sintió mal. ¿Qué haces?",
        "options": (
            ("Lo borro, me disculpo y no lo repito.", 0),
            ("Lo borro sin decir nada.", 1),
            ("Le digo que no se lo tome tan en serio.", 2),
            ("Lo dejo, porque es mi opinión.", 3),
        ),
    },
)
