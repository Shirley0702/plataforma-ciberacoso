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
          <h3 id={`concept-${lesson.id}`}>{lesson.summary}</h3>
          <details>
            <summary>Ver el contexto</summary>
            <p className="activity-content">{lesson.content}</p>
          </details>
        </section>
      )}
      <section className="interactive-activity" aria-label={INTERACTION_LABELS[lesson.interaction_type]}>
        {lesson.interaction_type === 'video' && <span className="learning-phase">Observa</span>}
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
