import { useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionOption, InteractionResponse } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzlePieceImage } from './PuzzlePieceImage'

interface CompletionPuzzleProps {
  options: InteractionOption[]
  chosenOptionId?: string
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (optionId: string) => void
  onCompletion: (completed: boolean, response?: InteractionResponse) => Promise<void>
}

export function CompletionPuzzle({
  options,
  chosenOptionId,
  prompt,
  visual,
  completed,
  feedback,
  saving,
  onChange,
  onCompletion,
}: CompletionPuzzleProps) {
  const [checked, setChecked] = useState(false)
  const completedOption = options.find((option) => option.recommended)
  const visibleChoice = completed ? completedOption?.id : chosenOptionId
  const selectedOption = options.find((option) => option.id === visibleChoice)

  const choose = (optionId: string) => {
    if (completed || saving) return
    setChecked(false)
    onChange(optionId)
  }

  const checkCompletion = () => {
    setChecked(true)
    if (selectedOption?.recommended) {
      void onCompletion(true, { chosen_option: selectedOption.id })
    }
  }

  return (
    <div className="completion-puzzle">
      <PuzzleGuide
        icon="puzzle"
        title="Completa la regla central del video"
        summary={prompt}
        steps={[
          'Lee la situación y la frase incompleta.',
          'Elige la pieza que conserva seguridad y control.',
          'Comprueba la regla antes de continuar.',
        ]}
        completion="la pieza elegida convierta la situación en una regla aplicable."
      />
      <section className="completion-board" aria-label="Frase para completar">
        <span>Situación</span>
        <p>{prompt}</p>
        <div className={`completion-slot ${selectedOption ? 'filled' : ''}`}>
          <PuzzleIcon name={selectedOption ? 'check' : 'puzzle'} size={22} />
          <strong>{selectedOption?.label ?? 'Elige abajo la pieza que completa la regla'}</strong>
        </div>
      </section>
      <div className="completion-options" aria-label="Piezas disponibles">
        {options.map((option, index) => (
          <button
            className={visibleChoice === option.id ? 'selected' : ''}
            type="button"
            aria-pressed={visibleChoice === option.id}
            disabled={completed || saving}
            onClick={() => choose(option.id)}
            key={option.id}
          >
            <PuzzlePieceImage
              visual={visual}
              pieceIndex={index}
              label={`Ilustración de la pieza ${index + 1}: ${option.label}`}
            />
            <span>{index + 1}</span><strong>{option.label}</strong>
          </button>
        ))}
      </div>
      <p className="puzzle-video-cue"><PuzzleIcon name="play" size={16} /> Pista del video: {visual.videoCue}</p>
      {checked && selectedOption && !selectedOption.recommended && (
        <p className="completion-feedback" role="alert">{selectedOption.feedback}</p>
      )}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
      {completed ? (
        <p className="puzzle-completed" role="status"><PuzzleIcon name="check" size={16} /> Regla completada</p>
      ) : (
        <button className="btn btn-primary puzzle-check-button" type="button" disabled={saving || !selectedOption} onClick={checkCompletion}>
          {saving ? 'Guardando…' : 'Comprobar la regla'}
        </button>
      )}
    </div>
  )
}
