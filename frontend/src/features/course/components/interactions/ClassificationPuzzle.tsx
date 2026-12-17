import { useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionCategory, InteractionItem } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzlePieceImage } from './PuzzlePieceImage'

interface ClassificationPuzzleProps {
  categories: InteractionCategory[]
  items: InteractionItem[]
  classifications: Record<string, string>
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (classifications: Record<string, string>) => void
  onCompletion: (completed: boolean) => Promise<void>
}

export function ClassificationPuzzle({
  categories,
  items,
  classifications,
  prompt,
  visual,
  completed,
  feedback,
  saving,
  onChange,
  onCompletion,
}: ClassificationPuzzleProps) {
  const [checked, setChecked] = useState(false)
  const [lockedItemIds, setLockedItemIds] = useState<string[]>(
    completed ? items.map((item) => item.id) : [],
  )
  const visibleClassifications = completed
    ? Object.fromEntries(items.map((item) => [item.id, item.category ?? '']))
    : classifications
  const allClassified = items.length > 0 && items.every((item) => visibleClassifications[item.id])
  const solved = allClassified && items.every((item) => visibleClassifications[item.id] === item.category)

  const classify = (itemId: string, categoryId: string) => {
    if (completed || saving || lockedItemIds.includes(itemId)) return
    setChecked(false)
    onChange({ ...visibleClassifications, [itemId]: categoryId })
  }

  const checkBoard = () => {
    const correctItemIds = items
      .filter((item) => visibleClassifications[item.id] === item.category)
      .map((item) => item.id)
    setLockedItemIds((current) => [...new Set([...current, ...correctItemIds])])
    setChecked(true)
    if (solved) void onCompletion(true)
  }

  return (
    <div className="classification-puzzle">
      <PuzzleGuide
        icon="mosaic"
        title="Clasifica cada tarjeta según su función"
        summary={prompt}
        steps={[
          'Lee la tarjeta completa.',
          'Elige debajo el grupo al que pertenece.',
          'Clasifica todas y comprueba el tablero.',
        ]}
        completion="cada tarjeta quede en el grupo que explica su función."
      />
      <div className="classification-legend" aria-label="Grupos disponibles">
        {categories.map((category) => (
          <div key={category.id}><strong>{category.label}</strong><span>{category.description}</span></div>
        ))}
      </div>
      <div className="classification-cards">
        {items.map((item, index) => {
          const locked = completed || lockedItemIds.includes(item.id)
          const needsReview = checked && visibleClassifications[item.id] !== item.category
          return (
            <article className={`${locked ? 'is-locked' : ''} ${needsReview ? 'needs-review' : ''}`} key={item.id}>
              <PuzzlePieceImage
                visual={visual}
                pieceIndex={index}
                label={`Ilustración para clasificar: ${item.label}`}
              />
              <div><strong>{item.label}</strong><p>{item.detail}</p></div>
              {locked && <span className="puzzle-lock-status"><PuzzleIcon name="lock" size={14} /> Clasificación confirmada</span>}
              <div className="classification-actions">
                {categories.map((category) => (
                  <button
                    className={visibleClassifications[item.id] === category.id ? 'selected' : ''}
                    type="button"
                    aria-pressed={visibleClassifications[item.id] === category.id}
                    disabled={locked || saving}
                    onClick={() => classify(item.id, category.id)}
                    key={category.id}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </article>
          )
        })}
      </div>
      <details className="puzzle-video-cue"><summary><PuzzleIcon name="play" size={16} /> Recordar la idea del video</summary><p>{visual.videoCue}</p></details>
      {checked && !solved && <p className="classification-feedback" role="alert">Las clasificaciones correctas quedaron confirmadas. Revisa únicamente las tarjetas marcadas.</p>}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
      {completed ? (
        <p className="puzzle-completed" role="status"><PuzzleIcon name="check" size={16} /> Tablero clasificado</p>
      ) : (
        <button className="btn btn-primary puzzle-check-button" type="button" disabled={saving || !allClassified} onClick={checkBoard}>
          {saving ? 'Guardando…' : 'Comprobar clasificación'}
        </button>
      )}
    </div>
  )
}
