import type { InteractionType } from '../types'

export type PuzzleKind = Exclude<InteractionType, 'video'>

export interface CoursePuzzleVisual {
  /** Una imagen por pieza, en el mismo orden que el contenido de la actividad. */
  pieces: string[]
  /** Imagen que acompaña el mensaje final. */
  closing: string
}

const FALLBACK_COURSE = 'prevencion'

const PIECE_FOLDER_BY_SLUG: Record<string, string> = {
  'acoso-vertical': 'autoridad',
  'acoso-horizontal': 'pares',
  'acoso-tecnologico': 'digital',
  'acoso-vulnerabilidad': 'diversidad',
  'fundamentos-preventivos': FALLBACK_COURSE,
}

// `closing` evita cerrar la actividad con la imagen de una pieza trampa.
const PIECES_BY_KIND: Record<PuzzleKind, { count: number; closing: number }> = {
  guided: { count: 4, closing: 4 },
  decision: { count: 4, closing: 4 },
  matching: { count: 4, closing: 4 },
  practice: { count: 2, closing: 2 },
  classification: { count: 4, closing: 1 },
  toolkit: { count: 5, closing: 4 },
  completion: { count: 2, closing: 2 },
  safety_plan: { count: 4, closing: 4 },
}

export function getCoursePuzzleVisual(
  unitSlug: string,
  kind: PuzzleKind,
): CoursePuzzleVisual {
  const folder = PIECE_FOLDER_BY_SLUG[unitSlug] ?? FALLBACK_COURSE
  const { count, closing } = PIECES_BY_KIND[kind]
  const piece = (number: number) => (
    `/assets/course-videos/narrative/pieces/${folder}/${kind}-${number}.webp`
  )

  return {
    pieces: Array.from({ length: count }, (_, index) => piece(index + 1)),
    closing: piece(closing),
  }
}
