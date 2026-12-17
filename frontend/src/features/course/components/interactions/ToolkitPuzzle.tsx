import { useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionItem } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzlePieceImage } from './PuzzlePieceImage'

interface ToolkitPuzzleProps {
  items: InteractionItem[]
  selectedItemIds: string[]
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (itemIds: string[]) => void
  onCompletion: (completed: boolean) => Promise<void>
}

export function ToolkitPuzzle({
  items,
  selectedItemIds,
  prompt,
  visual,
  completed,
  feedback,
  saving,
  onChange,
  onCompletion,
}: ToolkitPuzzleProps) {
  const [checked, setChecked] = useState(false)
  const expectedIds = items.filter((item) => item.recommended).map((item) => item.id)
  const [lockedItemIds, setLockedItemIds] = useState<string[]>(
    completed ? items.map((item) => item.id) : [],
  )
  const visibleSelection = completed ? expectedIds : selectedItemIds
  const solved = visibleSelection.length === expectedIds.length
    && expectedIds.every((itemId) => visibleSelection.includes(itemId))

  const toggle = (itemId: string) => {
    if (completed || saving || lockedItemIds.includes(itemId)) return
    setChecked(false)
    onChange(visibleSelection.includes(itemId)
      ? visibleSelection.filter((currentId) => currentId !== itemId)
      : [...visibleSelection, itemId])
  }

  const checkToolkit = () => {
    const correctItemIds = items
      .filter((item) => visibleSelection.includes(item.id) === Boolean(item.recommended))
      .map((item) => item.id)
    setLockedItemIds((current) => [...new Set([...current, ...correctItemIds])])
    setChecked(true)
    if (solved) void onCompletion(true)
  }

  return (
    <div className="toolkit-puzzle">
      <PuzzleGuide
        icon="shield"
        title="Construye un kit con las herramientas necesarias"
        summary={prompt}
        steps={[
          'Revisa todas las herramientas disponibles.',
          'Selecciona solo las que protegen en este caso.',
          'Comprueba el kit y cambia lo que no corresponda.',
        ]}
        completion="el kit incluya lo necesario sin acciones que aumenten la exposición."
      />
      <div className="toolkit-status" aria-live="polite">
        <span>Herramientas elegidas</span><strong>{visibleSelection.length}</strong>
      </div>
      <div className="toolkit-grid">
        {items.map((item, index) => {
          const selected = visibleSelection.includes(item.id)
          const locked = completed || lockedItemIds.includes(item.id)
          return (
            <button
              className={`${selected ? 'selected' : ''} ${locked ? 'is-locked' : ''} ${checked && selected !== Boolean(item.recommended) ? 'needs-review' : ''}`}
              type="button"
              aria-pressed={selected}
              disabled={locked || saving}
              onClick={() => toggle(item.id)}
              key={item.id}
            >
              <PuzzlePieceImage
                visual={visual}
                pieceIndex={index}
                label={`Ilustración de la herramienta: ${item.label}`}
              />
              <strong>{item.label}</strong>
              <small>{item.detail}</small>
              <span className="toolkit-toggle">{locked ? 'Confirmada' : selected ? 'En el kit' : 'Agregar'}</span>
            </button>
          )
        })}
      </div>
      <details className="puzzle-video-cue"><summary><PuzzleIcon name="play" size={16} /> Recordar la idea del video</summary><p>{visual.videoCue}</p></details>
      {checked && !solved && <p className="toolkit-feedback" role="alert">Las decisiones correctas quedaron confirmadas. Ajusta únicamente las herramientas marcadas.</p>}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
      {completed ? (
        <p className="puzzle-completed" role="status"><PuzzleIcon name="check" size={16} /> Kit construido</p>
      ) : (
        <button className="btn btn-primary puzzle-check-button" type="button" disabled={saving || visibleSelection.length === 0} onClick={checkToolkit}>
          {saving ? 'Guardando…' : 'Comprobar herramientas'}
        </button>
      )}
    </div>
  )
}
