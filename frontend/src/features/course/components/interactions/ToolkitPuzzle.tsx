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
  const visibleSelection = completed ? expectedIds : selectedItemIds
  const solved = visibleSelection.length === expectedIds.length
    && expectedIds.every((itemId) => visibleSelection.includes(itemId))

  const toggle = (itemId: string) => {
    if (completed || saving) return
    setChecked(false)
    onChange(visibleSelection.includes(itemId)
      ? visibleSelection.filter((currentId) => currentId !== itemId)
      : [...visibleSelection, itemId])
  }

  const checkToolkit = () => {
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
          'Selecciona solo las que aplican la enseñanza del video.',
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
          return (
            <button
              className={`${selected ? 'selected' : ''} ${checked && selected !== Boolean(item.recommended) ? 'needs-review' : ''}`}
              type="button"
              aria-pressed={selected}
              disabled={completed || saving}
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
              <span className="toolkit-toggle">{selected ? 'En el kit' : 'Agregar'}</span>
            </button>
          )
        })}
      </div>
      <p className="puzzle-video-cue"><PuzzleIcon name="play" size={16} /> Pista del video: {visual.videoCue}</p>
      {checked && !solved && <p className="toolkit-feedback" role="alert">El kit necesita ajustes. Retira las acciones que exponen o quitan control y conserva las herramientas protectoras.</p>}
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
