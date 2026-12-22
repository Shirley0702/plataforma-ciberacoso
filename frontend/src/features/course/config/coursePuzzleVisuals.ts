import type { InteractionType } from '../types'

export type PuzzleKind = Exclude<InteractionType, 'video'>

export interface CoursePuzzleVisual {
  src: string
}

interface CourseVisualIdentity {
  moduleAssets: [string, string]
}

const COURSE_VISUAL_IDENTITIES: Record<string, CourseVisualIdentity> = {
  'acoso-vertical': {
    moduleAssets: ['autoridad-limites-narrativo', 'autoridad-apoyo-narrativo'],
  },
  'acoso-horizontal': {
    moduleAssets: ['pares-presion-narrativo', 'pares-apoyo-narrativo'],
  },
  'acoso-tecnologico': {
    moduleAssets: ['digital-consentimiento-narrativo', 'digital-control-narrativo'],
  },
  'acoso-vulnerabilidad': {
    moduleAssets: ['diversidad-derechos-narrativo', 'diversidad-apoyo-narrativo'],
  },
  'fundamentos-preventivos': {
    moduleAssets: ['prevencion-phishing-narrativo', 'prevencion-cuentas-narrativo'],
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

  return { src: fileName }
}
