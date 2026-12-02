import type { InteractionType } from '../types'

export type PuzzleKind = Exclude<InteractionType, 'video'>

export interface CoursePuzzleVisual {
  src: string
  alt: string
  videoCue: string
}

interface CourseVisualIdentity {
  folder: string
  guidedImage: string
  subject: string
  conceptVideoCue: string
  responseVideoCue: string
}

const COURSE_VISUAL_IDENTITIES: Record<string, CourseVisualIdentity> = {
  'acoso-vertical': {
    folder: 'authority',
    guidedImage: 'authority-v3.jpg',
    subject: 'límites, apoyo y decisiones ante relaciones de autoridad',
    conceptVideoCue: 'Ana compara una tutoría con criterios y preguntas frente a otra que usa exposición pública y presión.',
    responseVideoCue: 'Ana recupera calma, ordena hechos, pregunta por la confidencialidad y elige acompañamiento.',
  },
  'acoso-horizontal': {
    folder: 'peers',
    guidedImage: 'peers-v2.jpg',
    subject: 'presión de grupo, apoyo privado y participación entre pares',
    conceptVideoCue: 'Mateo reconoce un patrón al observar repetición, poder grupal, consentimiento e impacto.',
    responseVideoCue: 'Mateo no reenvía, se acerca en privado, pregunta qué apoyo se desea y acompaña sin decidir.',
  },
  'acoso-tecnologico': {
    folder: 'digital-safety',
    guidedImage: 'digital-safety-v2.jpg',
    subject: 'privacidad, consentimiento y recuperación del control digital',
    conceptVideoCue: 'Killa pregunta si existe permiso claro, si incluye esa audiencia y si puede retirarse.',
    responseVideoCue: 'Killa usa un dispositivo confiable, protege el correo, cierra sesiones y conserva evidencia.',
  },
  'acoso-vulnerabilidad': {
    folder: 'diversity',
    guidedImage: 'diversity-v2.jpg',
    subject: 'trato digno, diversidad y participación inclusiva',
    conceptVideoCue: 'Sam observa acceso, privacidad y participación sin hacer suposiciones sobre una identidad.',
    responseVideoCue: 'Sam recibe apoyo cuando devuelven su turno, consultan en privado y reparan la oportunidad perdida.',
  },
  'fundamentos-preventivos': {
    folder: 'prevention',
    guidedImage: 'prevention-v2.jpg',
    subject: 'acuerdos, límites y autocuidado preventivo',
    conceptVideoCue: 'Diego revisa remitente, urgencia, enlace y solicitud antes de abrir o responder un mensaje.',
    responseVideoCue: 'Diego combina claves únicas, segundo factor, recuperación actualizada y revisión mensual.',
  },
}

const VISUAL_DESCRIPTION: Record<PuzzleKind, string> = {
  guided: 'Tres escenas ilustradas para comparar señales',
  decision: 'Mapa ilustrado con varios caminos posibles',
  matching: 'Mesa visual con señales que deben conectarse',
  practice: 'Escena ilustrada para construir una respuesta',
  classification: 'Tablero ilustrado para clasificar situaciones',
  toolkit: 'Mesa ilustrada para elegir herramientas de apoyo',
  completion: 'Escena ilustrada para completar una regla',
  safety_plan: 'Ruta ilustrada que debe ordenarse paso a paso',
}

const FILE_NAME_BY_KIND: Record<PuzzleKind, string> = {
  guided: '',
  decision: 'decision',
  matching: 'matching',
  practice: 'dialogue',
  classification: 'matching',
  toolkit: 'decision',
  completion: 'dialogue',
  safety_plan: 'sequence',
}

const FALLBACK_IDENTITY = COURSE_VISUAL_IDENTITIES['fundamentos-preventivos']

export function getCoursePuzzleVisual(
  unitSlug: string,
  kind: PuzzleKind,
): CoursePuzzleVisual {
  const identity = COURSE_VISUAL_IDENTITIES[unitSlug] ?? FALLBACK_IDENTITY
  const fileName = kind === 'guided'
    ? `/assets/course-puzzles/${identity.guidedImage}`
    : `/assets/course-puzzles/${identity.folder}/${FILE_NAME_BY_KIND[kind]}-v2.jpg`

  const usesConceptVideo = kind === 'guided' || kind === 'decision'

  return {
    src: fileName,
    alt: `${VISUAL_DESCRIPTION[kind]} sobre ${identity.subject}.`,
    videoCue: usesConceptVideo ? identity.conceptVideoCue : identity.responseVideoCue,
  }
}
