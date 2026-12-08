import { useState } from 'react'

import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionOption, InteractionResponse } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzlePieceImage } from './PuzzlePieceImage'

interface DecisionMapPuzzleProps {
  options: InteractionOption[]
  exploredOptionIds: string[]
  chosenOptionId?: string
  recoveryChoices: Record<string, string>
  completed: boolean
  feedback?: string
  saving: boolean
  prompt: string
  visual: CoursePuzzleVisual
  onChange: (
    optionIds: string[],
    chosenOptionId: string | undefined,
    recoveryChoices: Record<string, string>,
  ) => void
  onCompletion: (completed: boolean, response?: InteractionResponse) => Promise<void>
}

function recommendedRecovery(option: InteractionOption) {
  return option.follow_up_options?.find((choice) => choice.recommended)
}

export function DecisionMapPuzzle({
  options,
  exploredOptionIds,
  chosenOptionId,
  recoveryChoices,
  completed,
  feedback,
  saving,
  prompt,
  visual,
  onChange,
  onCompletion,
}: DecisionMapPuzzleProps) {
  const [checkedPaths, setCheckedPaths] = useState<string[]>(
    completed ? options.map((option) => option.id) : [],
  )
  const [pathsToReview, setPathsToReview] = useState<string[]>([])
  const [recoveriesValidated, setRecoveriesValidated] = useState(completed)
  const exploredIds = completed ? options.map((option) => option.id) : exploredOptionIds
  const exploredAll = options.length > 0 && exploredIds.length === options.length
  const chosenOption = options.find((option) => option.id === chosenOptionId)
  const answeredAll = options.every((option) => Boolean(recoveryChoices[option.id]))

  const explorePath = (optionId: string) => {
    if (completed || saving || exploredIds.includes(optionId)) return
    onChange([...exploredIds, optionId], chosenOptionId, recoveryChoices)
  }

  const chooseRecovery = (pathId: string, choiceId: string) => {
    if (completed || saving || checkedPaths.includes(pathId)) return
    const nextChoices = { ...recoveryChoices, [pathId]: choiceId }
    setPathsToReview((current) => current.filter((id) => id !== pathId))
    setRecoveriesValidated(false)
    onChange(exploredIds, chosenOptionId, nextChoices)
  }

  const checkRecoveries = () => {
    if (completed || saving || !answeredAll) return
    const correctPaths = options
      .filter((option) => recommendedRecovery(option)?.id === recoveryChoices[option.id])
      .map((option) => option.id)
    const incorrectPaths = options
      .filter((option) => !correctPaths.includes(option.id))
      .map((option) => option.id)
    setCheckedPaths(correctPaths)
    setPathsToReview(incorrectPaths)
    setRecoveriesValidated(incorrectPaths.length === 0)
  }

  const choosePath = (option: InteractionOption) => {
    if (completed || saving || !exploredAll || !recoveriesValidated) return
    onChange(exploredIds, option.id, recoveryChoices)
    if (option.recommended) {
      void onCompletion(true, {
        selected_items: exploredIds,
        classifications: recoveryChoices,
        chosen_option: option.id,
      })
    }
  }

  return (
    <div className="decision-map-puzzle">
      <PuzzleGuide
        icon="route"
        title="Simula decisiones y recupera el control"
        summary={prompt}
        steps={[
          'Abre cada camino y observa su consecuencia.',
          'Resuelve qué harías después en cada caso.',
          'Compara los aprendizajes y elige la mejor decisión inicial.',
        ]}
        completion="resuelvas las tres consecuencias y justifiques la ruta más protectora."
      />

      <section className="decision-board" aria-label="Simulación de caminos, consecuencias y respuestas">
        <div className="decision-start">
          <PuzzleIcon name="compass" size={21} />
          <span>Situación</span>
        </div>
        <div className="decision-route-line" aria-hidden="true" />
        <div className={`decision-paths ${exploredIds.length ? 'analysis-mode' : ''}`}>
          {options.map((option, index) => {
            const revealed = exploredIds.includes(option.id)
            const selectedRecoveryId = recoveryChoices[option.id]
            const selectedRecovery = option.follow_up_options?.find(
              (choice) => choice.id === selectedRecoveryId,
            )
            const pathChecked = checkedPaths.includes(option.id)
            const needsReview = pathsToReview.includes(option.id)
            return (
              <article
                className={[
                  'decision-card',
                  revealed && 'revealed',
                  pathChecked && 'resolved',
                  needsReview && 'needs-review',
                ].filter(Boolean).join(' ')}
                key={option.id}
              >
                <span className="decision-card-number">Camino {index + 1}</span>
                <PuzzlePieceImage
                  visual={visual}
                  pieceIndex={index}
                  label={`Ilustración del camino ${index + 1}: ${option.label}`}
                />
                <h4>{option.label}</h4>
                {revealed ? (
                  <>
                    <div className="decision-consequence">
                      <PuzzleIcon name="outcome" size={19} />
                      <p><strong>Consecuencia</strong>{option.feedback}</p>
                    </div>
                    <fieldset className="decision-recovery">
                      <legend>{option.follow_up_prompt ?? '¿Qué harías ahora?'}</legend>
                      <div>
                        {(option.follow_up_options ?? []).map((choice) => (
                          <button
                            type="button"
                            className={selectedRecoveryId === choice.id ? 'selected' : ''}
                            aria-pressed={selectedRecoveryId === choice.id}
                            disabled={saving || completed || pathChecked}
                            onClick={() => chooseRecovery(option.id, choice.id)}
                            key={choice.id}
                          >
                            <span>{choice.label}</span>
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    {pathChecked && (
                      <div className="decision-learning" role="status">
                        <PuzzleIcon name="check" size={16} />
                        <p><strong>Aprendizaje</strong>{option.principle}</p>
                      </div>
                    )}
                    {needsReview && selectedRecovery && (
                      <p className="decision-path-review" role="alert">
                        {selectedRecovery.feedback}
                      </p>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={saving}
                    aria-label={`Explorar camino ${index + 1}: ${option.label}`}
                    onClick={() => explorePath(option.id)}
                  >
                    Abrir simulación <PuzzleIcon name="arrow" size={17} />
                  </button>
                )}
              </article>
            )
          })}
        </div>
      </section>

      <p className="puzzle-video-cue"><PuzzleIcon name="play" size={16} /> Concepto para aplicar: {visual.videoCue}</p>

      <div className="decision-progress" aria-live="polite">
        <span>
          {!exploredAll
            ? 'Abre los tres caminos para continuar.'
            : recoveriesValidated
              ? 'Resolviste las consecuencias. Compara la decisión inicial.'
              : 'Decide cómo responderías a cada consecuencia.'}
        </span>
        <strong>{checkedPaths.length}/{options.length} resueltas</strong>
      </div>

      {exploredAll && !completed && !recoveriesValidated && (
        <div className="decision-check">
          <span>
            {answeredAll
              ? 'Ya puedes comprobar tus tres respuestas.'
              : 'Elige una respuesta en cada camino.'}
          </span>
          <button type="button" disabled={!answeredAll || saving} onClick={checkRecoveries}>
            Comprobar decisiones
          </button>
        </div>
      )}

      {recoveriesValidated && !completed && (
        <section className="decision-final-choice" aria-label="Elección final">
          <div>
            <span>Comparación final</span>
            <strong>Ahora que sabes prevenir y recuperarte, ¿qué harías primero?</strong>
          </div>
          <div>
            {options.map((option, index) => (
              <button
                className={chosenOptionId === option.id ? 'selected' : ''}
                type="button"
                disabled={saving}
                aria-label={`Elegir camino ${index + 1}: ${option.label}`}
                onClick={() => choosePath(option)}
                key={option.id}
              >
                Camino {index + 1}
              </button>
            ))}
          </div>
        </section>
      )}

      {chosenOption && !chosenOption.recommended && !completed && (
        <p className="consequence-review" role="alert">
          Esa opción obliga a reparar un daño que podía evitarse. Compara los tres aprendizajes y prueba otra ruta inicial.
        </p>
      )}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
      {completed && <p className="puzzle-completed" role="status"><PuzzleIcon name="check" size={16} /> Simulación resuelta</p>}
    </div>
  )
}
