import type { InteractionResponse, InteractionType, LearningItem } from '../types'
import { InteractionPanel } from './interactions/InteractionPanel'
import { PuzzleIcon } from './PuzzleIcon'

const INTERACTION_LABELS: Record<InteractionType, string> = {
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

const INTERACTION_ICONS: Record<InteractionType, Parameters<typeof PuzzleIcon>[0]['name']> = {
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

interface LearningActivityProps {
  lesson: LearningItem
  unitSlug: string
  moduleNumber: number
  activityNumber: number | null
  saving: boolean
  response: InteractionResponse
  feedback?: string
  onResponseChange: (response: InteractionResponse) => void
  onCompletion: (
    lesson: LearningItem,
    completed: boolean,
    responseOverride?: InteractionResponse,
  ) => Promise<void>
}

export function LearningActivity({
  lesson,
  unitSlug,
  moduleNumber,
  activityNumber,
  saving,
  response,
  feedback,
  onResponseChange,
  onCompletion,
}: LearningActivityProps) {
  const label = INTERACTION_LABELS[lesson.interaction_type]

  return (
    <article className={`learning-activity interaction-${lesson.interaction_type}`}>
      <header className="learning-activity-header" data-module={moduleNumber} data-activity={activityNumber ?? 'video'}>
        <span className="learning-activity-icon" aria-hidden="true">
          <PuzzleIcon name={INTERACTION_ICONS[lesson.interaction_type]} size={28} />
        </span>
        <div className="learning-activity-heading">
          <p className="learning-activity-kicker">
            <span className="activity-type">{label}</span>
            <span className="activity-duration"> · {lesson.duration_minutes} min</span>
          </p>
          <h2>{lesson.title}</h2>
          {lesson.interaction_type !== 'video' && <p className="learning-activity-summary">{lesson.summary}</p>}
        </div>
      </header>
      <section className="interactive-activity" aria-label={label}>
        <InteractionPanel
          lesson={lesson}
          unitSlug={unitSlug}
          response={response}
          feedback={feedback}
          saving={saving}
          onResponseChange={onResponseChange}
          onCompletion={(completed, responseOverride) => (
            onCompletion(lesson, completed, responseOverride)
          )}
        />
      </section>
    </article>
  )
}
