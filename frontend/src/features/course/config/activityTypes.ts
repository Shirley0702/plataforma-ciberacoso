import type { PuzzleIcon } from '../components/PuzzleIcon'
import type { InteractionType } from '../types'

export const ACTIVITY_LABELS: Record<InteractionType, string> = {
  video: 'Video de aprendizaje',
  guided: 'Laboratorio visual',
  decision: 'Simulación de decisiones',
  matching: 'Puzzle de conexiones',
  practice: 'Laboratorio de respuestas',
  classification: 'Tablero de clasificación',
  toolkit: 'Constructor de herramientas',
  completion: 'Puzzle para completar',
  safety_plan: 'Puzzle de secuencia segura',
}

export const ACTIVITY_ICONS: Record<InteractionType, Parameters<typeof PuzzleIcon>[0]['name']> = {
  video: 'play',
  guided: 'mosaic',
  decision: 'route',
  matching: 'connect',
  practice: 'reply',
  classification: 'tag',
  toolkit: 'key',
  completion: 'puzzle',
  safety_plan: 'sequence',
}
