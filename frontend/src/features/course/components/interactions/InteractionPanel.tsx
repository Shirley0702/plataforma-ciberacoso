import type { InteractionResponse, LearningItem } from '../../types'
import { getCoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import { DecisionMapPuzzle } from './DecisionMapPuzzle'
import { DialogueBuilderPuzzle } from './DialogueBuilderPuzzle'
import { ClassificationPuzzle } from './ClassificationPuzzle'
import { ApplicationBuilderPuzzle } from './ApplicationBuilderPuzzle'
import { VisualCaseLab } from './VisualCaseLab'
import { MatchingPuzzle } from './MatchingPuzzle'
import { OrderingPuzzle } from './OrderingPuzzle'
import { ToolkitPuzzle } from './ToolkitPuzzle'
import { StoryPuzzle } from './StoryPuzzle'
import { VideoExperience } from './VideoExperience'

interface InteractionPanelProps {
  lesson: LearningItem
  unitSlug: string
  response: InteractionResponse
  feedback?: string
  saving: boolean
  onResponseChange: (response: InteractionResponse) => void
  onCompletion: (
    completed: boolean,
    responseOverride?: InteractionResponse,
  ) => Promise<void>
}

export function InteractionPanel(props: InteractionPanelProps) {
  const { lesson, unitSlug } = props
  if (lesson.interaction_type === 'video') return <PuzzleBody {...props} />
  return (
    <StoryPuzzle key={lesson.id} visual={getCoursePuzzleVisual(unitSlug, lesson.interaction_type)} completed={lesson.completed}>
      <PuzzleBody {...props} />
    </StoryPuzzle>
  )
}

function PuzzleBody({
  lesson,
  unitSlug,
  response,
  feedback,
  saving,
  onResponseChange,
  onCompletion,
}: InteractionPanelProps) {
  const config = lesson.interaction_config

  if (lesson.interaction_type === 'video') {
    return (
      <VideoExperience
        viewingPrompt={lesson.interaction_prompt}
        config={config}
        completed={lesson.completed}
        feedback={feedback}
        saving={saving}
        onCompletion={onCompletion}
      />
    )
  }

  if (lesson.interaction_type === 'guided') {
    const visual = getCoursePuzzleVisual(unitSlug, 'guided')
    return (
      <VisualCaseLab
        cards={config.cards ?? []}
        answers={response.classifications ?? {}}
        prompt={lesson.interaction_prompt}
        visual={visual}
        completed={lesson.completed}
        feedback={feedback}
        saving={saving}
        onChange={(classifications) => onResponseChange({ classifications })}
        onCompletion={onCompletion}
      />
    )
  }

  if (lesson.interaction_type === 'decision') {
    const visual = getCoursePuzzleVisual(unitSlug, 'decision')
    return (
      <DecisionMapPuzzle
        options={config.options ?? []}
        exploredOptionIds={response.selected_items ?? []}
        chosenOptionId={response.chosen_option}
        recoveryChoices={response.classifications ?? {}}
        completed={lesson.completed}
        feedback={feedback}
        saving={saving}
        prompt={lesson.interaction_prompt}
        visual={visual}
        onChange={(selectedItems, chosenOption, classifications) => onResponseChange({
          selected_items: selectedItems,
          chosen_option: chosenOption,
          classifications,
        })}
        onCompletion={onCompletion}
      />
    )
  }

  if (lesson.interaction_type === 'practice') {
    const visual = getCoursePuzzleVisual(unitSlug, 'practice')
    return (
      <DialogueBuilderPuzzle
        options={config.options ?? []}
        exploredOptionIds={response.selected_items ?? []}
        chosenOptionId={response.chosen_option}
        completed={lesson.completed}
        feedback={feedback}
        saving={saving}
        prompt={lesson.interaction_prompt}
        visual={visual}
        onChange={(selectedItems, chosenOption) => onResponseChange({
          selected_items: selectedItems,
          chosen_option: chosenOption,
        })}
        onCompletion={onCompletion}
      />
    )
  }

  if (lesson.interaction_type === 'matching') {
    const visual = getCoursePuzzleVisual(unitSlug, 'matching')
    return (
      <MatchingPuzzle
        items={config.items ?? []}
        prompt={lesson.interaction_prompt}
        visual={visual}
        matches={response.matches ?? {}}
        completed={lesson.completed}
        feedback={feedback}
        saving={saving}
        onChange={(matches) => onResponseChange({ matches })}
        onCompletion={(completed, matches) => onCompletion(completed, matches ? { matches } : undefined)}
      />
    )
  }

  if (lesson.interaction_type === 'classification') {
    const visual = getCoursePuzzleVisual(unitSlug, 'classification')
    return (
      <ClassificationPuzzle
        categories={config.categories ?? []}
        items={config.items ?? []}
        classifications={response.classifications ?? {}}
        prompt={lesson.interaction_prompt}
        visual={visual}
        completed={lesson.completed}
        feedback={feedback}
        saving={saving}
        onChange={(classifications) => onResponseChange({ classifications })}
        onCompletion={onCompletion}
      />
    )
  }

  if (lesson.interaction_type === 'toolkit') {
    const visual = getCoursePuzzleVisual(unitSlug, 'toolkit')
    return (
      <ToolkitPuzzle
        items={config.items ?? []}
        selectedItemIds={response.selected_items ?? []}
        prompt={lesson.interaction_prompt}
        visual={visual}
        completed={lesson.completed}
        feedback={feedback}
        saving={saving}
        onChange={(selectedItems) => onResponseChange({ selected_items: selectedItems })}
        onCompletion={onCompletion}
      />
    )
  }

  if (lesson.interaction_type === 'completion') {
    const visual = getCoursePuzzleVisual(unitSlug, 'completion')
    return (
      <ApplicationBuilderPuzzle
        slots={config.application_slots ?? []}
        selectedItemIds={response.selected_items ?? []}
        prompt={lesson.interaction_prompt}
        visual={visual}
        completed={lesson.completed}
        feedback={feedback}
        saving={saving}
        onChange={(selectedItems) => onResponseChange({ selected_items: selectedItems })}
        onCompletion={onCompletion}
      />
    )
  }

  const visual = getCoursePuzzleVisual(unitSlug, 'safety_plan')
  return (
    <OrderingPuzzle
      items={config.items ?? []}
      prompt={lesson.interaction_prompt}
      visual={visual}
      orderedItemIds={response.selected_items ?? []}
      completed={lesson.completed}
      feedback={feedback}
      privacyNote={config.privacy_note}
      saving={saving}
      onChange={(orderedItemIds) => onResponseChange({ selected_items: orderedItemIds })}
      onCompletion={(completed, itemIds) => onCompletion(completed, itemIds ? { selected_items: itemIds } : undefined)}
    />
  )
}
