import type { InteractionType } from '../types'

export type PuzzleKind = Exclude<InteractionType, 'video'>

export interface CoursePuzzleVisual {
  src: string
  videoCue: string
}

interface CourseVisualIdentity {
  moduleAssets: [string, string]
  conceptVideoCue: string
  responseVideoCue: string
}

const COURSE_VISUAL_IDENTITIES: Record<string, CourseVisualIdentity> = {
  'acoso-vertical': {
    moduleAssets: ['autoridad-limites-narrativo', 'autoridad-apoyo-narrativo'],
    conceptVideoCue: 'Ana compara una tutoría con criterios y preguntas frente a otra que usa exposición pública y presión.',
    responseVideoCue: 'Ana recupera calma, ordena hechos, pregunta por la confidencialidad y elige acompañamiento.',
  },
  'acoso-horizontal': {
    moduleAssets: ['pares-presion-narrativo', 'pares-apoyo-narrativo'],
    conceptVideoCue: 'Mateo reconoce un patrón al observar repetición, poder grupal, consentimiento e impacto.',
    responseVideoCue: 'Mateo no reenvía, se acerca en privado, pregunta qué apoyo se desea y acompaña sin decidir.',
  },
  'acoso-tecnologico': {
    moduleAssets: ['digital-consentimiento-narrativo', 'digital-control-narrativo'],
    conceptVideoCue: 'Killa pregunta si existe permiso claro, si incluye esa audiencia y si puede retirarse.',
    responseVideoCue: 'Killa usa un dispositivo confiable, protege el correo, cierra sesiones y conserva evidencia.',
  },
  'acoso-vulnerabilidad': {
    moduleAssets: ['diversidad-derechos-narrativo', 'diversidad-apoyo-narrativo'],
    conceptVideoCue: 'Sam observa acceso, privacidad y participación sin hacer suposiciones sobre una identidad.',
    responseVideoCue: 'Sam recibe apoyo cuando devuelven su turno, consultan en privado y reparan la oportunidad perdida.',
  },
  'fundamentos-preventivos': {
    moduleAssets: ['prevencion-phishing-narrativo', 'prevencion-cuentas-narrativo'],
    conceptVideoCue: 'Diego revisa remitente, urgencia, enlace y solicitud antes de abrir o responder un mensaje.',
    responseVideoCue: 'Diego combina claves únicas, segundo factor, recuperación actualizada y revisión mensual.',
  },
}

const PUZZLE_ASSET_BY_KIND: Record<PuzzleKind, { moduleIndex: 0 | 1; activityNumber: number }> = {
  guided: { moduleIndex: 0, activityNumber: 1 },
  decision: { moduleIndex: 0, activityNumber: 2 },
  matching: { moduleIndex: 0, activityNumber: 3 },
  practice: { moduleIndex: 0, activityNumber: 4 },
  classification: { moduleIndex: 1, activityNumber: 1 },
  toolkit: { moduleIndex: 1, activityNumber: 2 },
  completion: { moduleIndex: 1, activityNumber: 3 },
  safety_plan: { moduleIndex: 1, activityNumber: 4 },
}

const FALLBACK_IDENTITY = COURSE_VISUAL_IDENTITIES['fundamentos-preventivos']

export function getCoursePuzzleVisual(
  unitSlug: string,
  kind: PuzzleKind,
): CoursePuzzleVisual {
  const identity = COURSE_VISUAL_IDENTITIES[unitSlug] ?? FALLBACK_IDENTITY
  const asset = PUZZLE_ASSET_BY_KIND[kind]
  const moduleAsset = identity.moduleAssets[asset.moduleIndex]
  const fileName = `/assets/course-videos/narrative/atlases/${moduleAsset}/act-${String(asset.activityNumber).padStart(2, '0')}.png`

  // Cada módulo usa la idea de su propio video: el módulo 2 aún no se ha visto en el módulo 1.
  const usesConceptVideo = asset.moduleIndex === 0

  return {
    src: fileName,
    videoCue: usesConceptVideo ? identity.conceptVideoCue : identity.responseVideoCue,
  }
}
