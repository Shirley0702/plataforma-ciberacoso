import { useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type {
  ApplicationPuzzleSlot,
  InteractionResponse,
} from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzlePieceImage } from './PuzzlePieceImage'

interface ApplicationBuilderPuzzleProps {
  slots: ApplicationPuzzleSlot[]
  selectedItemIds: string[]
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (optionIds: string[]) => void
  onCompletion: (completed: boolean, response?: InteractionResponse) => Promise<void>
}

function selectedOptionId(slot: ApplicationPuzzleSlot, selectedItemIds: string[]) {
  return slot.options.find((option) => selectedItemIds.includes(option.id))?.id
}

export function ApplicationBuilderPuzzle({
  slots,
  selectedItemIds,
  prompt,
  visual,
  completed,
  feedback,
  saving,
  onChange,
  onCompletion,
}: ApplicationBuilderPuzzleProps) {
  const [checked, setChecked] = useState(false)
  const [lockedSlotIds, setLockedSlotIds] = useState<string[]>([])
  const expectedIds = slots
    .map((slot) => slot.options.find((option) => option.recommended)?.id)
    .filter((optionId): optionId is string => Boolean(optionId))
  const visibleSelection = completed ? expectedIds : selectedItemIds
  const selectedIdsBySlot = slots.map((slot) => selectedOptionId(slot, visibleSelection))
  const allSlotsFilled = selectedIdsBySlot.every(Boolean)
  const solved = expectedIds.length === slots.length
    && selectedIdsBySlot.every((optionId, index) => optionId === expectedIds[index])

  const choose = (slot: ApplicationPuzzleSlot, optionId: string) => {
    if (completed || saving || lockedSlotIds.includes(slot.id)) return
    const nextSelection = slots
      .map((currentSlot) => (
        currentSlot.id === slot.id
          ? optionId
          : selectedOptionId(currentSlot, visibleSelection)
      ))
      .filter((currentId): currentId is string => Boolean(currentId))
    setChecked(false)
    onChange(nextSelection)
  }

  const checkApplication = () => {
    setChecked(true)
    setLockedSlotIds(slots
      .filter((_, index) => selectedIdsBySlot[index] === expectedIds[index])
      .map((slot) => slot.id))
    if (solved) {
      void onCompletion(true, { selected_items: expectedIds })
    }
  }

  const preview = slots.map((slot, index) => {
    const option = slot.options.find((candidate) => candidate.id === selectedIdsBySlot[index])
    return option?.label ?? `[${slot.label.toLowerCase()}]`
  }).join(' ')

  return (
    <div className="application-builder-puzzle">
      <header className="application-builder-intro">
        <span className="application-builder-icon"><PuzzleIcon name="puzzle" size={24} /></span>
        <div>
          <span>Reto de aplicación</span>
          <strong>Construye una respuesta para un caso nuevo</strong>
          <p>{prompt}</p>
        </div>
      </header>

      <section className="application-builder-preview" aria-live="polite">
        <span>Tu respuesta</span>
        <p>{preview}</p>
      </section>

      <div className="application-builder-slots">
        {slots.map((slot, slotIndex) => {
          const currentOptionId = selectedIdsBySlot[slotIndex]
          const currentOption = slot.options.find((option) => option.id === currentOptionId)
          const locked = completed || lockedSlotIds.includes(slot.id)
          const needsReview = checked && currentOption && !currentOption.recommended

          return (
            <section
              className={`${locked ? 'is-locked' : ''} ${needsReview ? 'needs-review' : ''}`}
              aria-labelledby={`application-slot-${slot.id}`}
              key={slot.id}
            >
              <header>
                <span>{slotIndex + 1}</span>
                <div>
                  <strong id={`application-slot-${slot.id}`}>{slot.label}</strong>
                  <p>{slot.prompt}</p>
                </div>
                {locked && <small><PuzzleIcon name="lock" size={15} /> Confirmada</small>}
              </header>
              <div className="application-builder-options">
                {slot.options.map((option, optionIndex) => (
                  <button
                    className={currentOptionId === option.id ? 'selected' : ''}
                    type="button"
                    aria-pressed={currentOptionId === option.id}
                    disabled={locked || saving}
                    onClick={() => choose(slot, option.id)}
                    key={option.id}
                  >
                    <PuzzlePieceImage
                      visual={visual}
                      pieceIndex={(slotIndex * 2) + optionIndex}
                      label={`Pieza visual para: ${option.label}`}
                    />
                    <strong>{option.label}</strong>
                  </button>
                ))}
              </div>
              {needsReview && (
                <p className="application-builder-hint" role="alert">
                  <PuzzleIcon name="compass" size={16} /> {currentOption.feedback}
                </p>
              )}
            </section>
          )
        })}
      </div>

      {checked && !solved && (
        <p className="completion-feedback" role="alert">
          Las partes correctas quedaron confirmadas. Cambia únicamente la parte marcada.
        </p>
      )}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
      {completed ? (
        <p className="puzzle-completed" role="status"><PuzzleIcon name="check" size={16} /> Respuesta construida</p>
      ) : (
        <button
          className="btn btn-primary puzzle-check-button"
          type="button"
          disabled={saving || !allSlotsFilled}
          onClick={checkApplication}
        >
          {saving ? 'Guardando…' : 'Comprobar respuesta'}
        </button>
      )}
    </div>
  )
}
