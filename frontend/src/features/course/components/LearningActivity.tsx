import { ACTIVITY_LABELS } from '../config/activityTypes'
import type { InteractionResponse, LearningItem } from '../types'
import { InteractionPanel } from './interactions/InteractionPanel'

interface LearningActivityProps {
  lesson: LearningItem
  unitSlug: string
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
  saving,
  response,
  feedback,
  onResponseChange,
  onCompletion,
}: LearningActivityProps) {
  return (
    <article className={`learning-activity interaction-${lesson.interaction_type}`}>
      <section className="interactive-activity" aria-label={ACTIVITY_LABELS[lesson.interaction_type]}>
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
