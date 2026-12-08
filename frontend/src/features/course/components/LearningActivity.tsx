import type { InteractionResponse, InteractionType, LearningItem } from '../types'
import { InteractionPanel } from './interactions/InteractionPanel'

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
  const positionLabel = lesson.interaction_type === 'video'
    ? `Módulo ${moduleNumber} · Video`
    : `Módulo ${moduleNumber} · Actividad ${activityNumber}`

  return (
    <article className={`learning-activity interaction-${lesson.interaction_type}`}>
      <header className="learning-activity-header">
        <div>
          <span className="activity-kicker">{positionLabel}</span>
          <span className="activity-type">{INTERACTION_LABELS[lesson.interaction_type]}</span>
        </div>
        <span className="activity-duration">{lesson.duration_minutes} min</span>
      </header>
      <h2>{lesson.title}</h2>
      {lesson.interaction_type !== 'video' && (
        <section className="learning-concept" aria-labelledby={`concept-${lesson.id}`}>
          <span className="learning-phase">Idea clave</span>
          <h3 id={`concept-${lesson.id}`}>{lesson.summary}</h3>
          <p className="activity-content">{lesson.content}</p>
        </section>
      )}
      <section className="interactive-activity" aria-label={INTERACTION_LABELS[lesson.interaction_type]}>
        <span className="learning-phase">
          {lesson.interaction_type === 'video' ? 'Observa' : 'Actividad interactiva'}
        </span>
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
