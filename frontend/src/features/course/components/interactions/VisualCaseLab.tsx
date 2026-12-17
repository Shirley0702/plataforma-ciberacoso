import { useMemo, useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionCard, InteractionResponse } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzlePieceImage } from './PuzzlePieceImage'

interface VisualCaseLabProps {
  cards: InteractionCard[]
  answers: Record<string, string>
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (answers: Record<string, string>) => void
  onCompletion: (
    completed: boolean,
    responseOverride?: InteractionResponse,
  ) => Promise<void>
}

const recommendedOptionId = (card: InteractionCard) => (
  card.options.find((option) => option.recommended)?.id
)

export function VisualCaseLab({
  cards,
  answers,
  prompt,
  visual,
  completed,
  feedback,
  saving,
  onChange,
  onCompletion,
}: VisualCaseLabProps) {
  const expectedAnswers = useMemo(
    () => Object.fromEntries(
      cards
        .map((card) => [card.id, recommendedOptionId(card)] as const)
        .filter((entry): entry is readonly [string, string] => Boolean(entry[1])),
    ),
    [cards],
  )
  const visibleAnswers = completed ? expectedAnswers : answers
  const [checked, setChecked] = useState(false)
  const [lockedCardIds, setLockedCardIds] = useState<string[]>(
    completed ? cards.map((card) => card.id) : [],
  )

  const correctCardIds = cards
    .filter((card) => visibleAnswers[card.id] === expectedAnswers[card.id])
    .map((card) => card.id)
  const solved = cards.length > 0 && correctCardIds.length === cards.length

  const chooseAnswer = (cardId: string, optionId: string) => {
    if (completed || saving || lockedCardIds.includes(cardId)) return
    onChange({ ...visibleAnswers, [cardId]: optionId })
    setChecked(false)
  }

  const checkAnswers = () => {
    if (completed || saving) return
    setChecked(true)
    setLockedCardIds((current) => [...new Set([...current, ...correctCardIds])])
    if (solved) {
      void onCompletion(true, { classifications: expectedAnswers })
    }
  }

  return (
    <div className="visual-case-lab">
      <header className="visual-case-intro">
        <span className="visual-case-intro-icon"><PuzzleIcon name="target" size={21} /></span>
        <div>
          <span>Laboratorio visual</span>
          <strong>Decide qué harías en cada situación</strong>
          <p>{prompt}</p>
        </div>
      </header>

      <div className="visual-case-layout">
        <section className="visual-case-grid" aria-label="Situaciones para analizar">
          {cards.map((card, index) => {
            const selectedOptionId = visibleAnswers[card.id]
            const correct = selectedOptionId === expectedAnswers[card.id]
            const locked = completed || lockedCardIds.includes(card.id)
            const needsReview = checked && Boolean(selectedOptionId) && !correct
            const selectedOption = card.options.find((option) => option.id === selectedOptionId)

            return (
              <article
                className={`visual-case-card ${locked ? 'is-locked' : ''} ${needsReview ? 'needs-review' : ''}`}
                key={card.id}
              >
                <PuzzlePieceImage
                  visual={visual}
                  pieceIndex={index}
                  label={`Situación ${index + 1}: ${card.title}`}
                />
                <header>
                  <span>{locked ? <PuzzleIcon name="check" size={16} /> : index + 1}</span>
                  <div>
                    <small>Situación {index + 1}</small>
                    <strong>{card.title}</strong>
                  </div>
                </header>
                <p>{card.prompt}</p>
                <div className="visual-case-options">
                  {card.options.map((option) => (
                    <button
                      className={selectedOptionId === option.id ? 'selected' : ''}
                      type="button"
                      aria-pressed={selectedOptionId === option.id}
                      disabled={locked || saving}
                      onClick={() => chooseAnswer(card.id, option.id)}
                      key={option.id}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                {needsReview && selectedOption && (
                  <p className="visual-case-feedback" role="alert">
                    <PuzzleIcon name="clue" size={16} /> {selectedOption.feedback}
                  </p>
                )}
              </article>
            )
          })}
          <details className="puzzle-video-cue"><summary><PuzzleIcon name="play" size={16} /> Recordar la idea del video</summary><p>{visual.videoCue}</p></details>
        </section>

        <aside className="principle-notebook" aria-live="polite">
          <div className="principle-notebook-header">
            <div>
              <span>Principios construidos</span>
              <strong>{completed ? cards.length : lockedCardIds.length} de {cards.length}</strong>
            </div>
            <progress value={completed ? cards.length : lockedCardIds.length} max={Math.max(cards.length, 1)}>
              {completed ? cards.length : lockedCardIds.length} de {cards.length}
            </progress>
          </div>
          <ol>
            {cards.map((card, index) => {
              const revealed = completed || lockedCardIds.includes(card.id)
              return (
                <li className={revealed ? 'revealed' : ''} key={card.id}>
                  <span>{revealed ? <PuzzleIcon name="clue" size={18} /> : index + 1}</span>
                  <div>
                    <strong>{revealed ? card.title : `Principio ${index + 1} pendiente`}</strong>
                    <p>{revealed ? card.body : 'Toma una decisión acertada para construir este principio.'}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </aside>
      </div>

      {!completed && (
        <div className="visual-case-check">
          <span>{Object.keys(visibleAnswers).length} de {cards.length} decisiones marcadas</span>
          <button
            type="button"
            disabled={saving || Object.keys(visibleAnswers).length !== cards.length}
            onClick={checkAnswers}
          >
            Comprobar decisiones
          </button>
        </div>
      )}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
      {completed && (
        <p className="puzzle-completed" role="status"><PuzzleIcon name="check" size={16} /> Laboratorio resuelto</p>
      )}
    </div>
  )
}
