import { useMemo, useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionItem } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzlePieceImage } from './PuzzlePieceImage'

interface OrderingPuzzleProps {
  items: InteractionItem[]
  orderedItemIds: string[]
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  privacyNote?: string
  saving: boolean
  onChange: (itemIds: string[]) => void
  onCompletion: (completed: boolean) => Promise<void>
}

function hasEveryItem(order: string[], expectedIds: string[]) {
  return order.length === expectedIds.length
    && new Set(order).size === expectedIds.length
    && expectedIds.every((itemId) => order.includes(itemId))
}

function placeItemAtPosition(order: string[], itemId: string, targetIndex: number) {
  const currentIndex = order.indexOf(itemId)
  if (currentIndex < 0 || targetIndex < 0 || targetIndex >= order.length) return order
  const nextOrder = [...order]
  ;[nextOrder[currentIndex], nextOrder[targetIndex]] = [nextOrder[targetIndex], nextOrder[currentIndex]]
  return nextOrder
}

export function OrderingPuzzle({
  items,
  orderedItemIds,
  prompt,
  visual,
  completed,
  feedback,
  privacyNote,
  saving,
  onChange,
  onCompletion,
}: OrderingPuzzleProps) {
  const [checked, setChecked] = useState(false)
  const expectedOrder = useMemo(() => items.map((item) => item.id), [items])
  const scrambledOrder = useMemo(
    () => expectedOrder.length > 1 ? [...expectedOrder.slice(1), expectedOrder[0]] : expectedOrder,
    [expectedOrder],
  )
  const activeOrder = completed
    ? expectedOrder
    : hasEveryItem(orderedItemIds, expectedOrder) ? orderedItemIds : scrambledOrder
  const orderedItems = activeOrder
    .map((itemId) => items.find((item) => item.id === itemId))
    .filter((item): item is InteractionItem => Boolean(item))
  const solved = activeOrder.every((itemId, index) => itemId === expectedOrder[index])
  const correctPositions = activeOrder.filter((itemId, index) => itemId === expectedOrder[index]).length
  const lockedPositions = activeOrder.map(
    (itemId, index) => checked && itemId === expectedOrder[index],
  )

  const updateOrder = (nextOrder: string[]) => {
    onChange(nextOrder)
  }

  const resetOrder = () => {
    setChecked(false)
    onChange(scrambledOrder)
  }

  const checkOrder = () => {
    setChecked(true)
    if (solved) void onCompletion(true)
  }

  return (
    <div className="ordering-puzzle route-ordering-puzzle">
      <PuzzleGuide
        icon="sequence"
        title="Ordena una ruta que pueda aplicarse paso a paso"
        summary={prompt}
        steps={[
          'Lee todas las acciones antes de asignarles un paso.',
          'En cada tarjeta, elige directamente el número de paso que le corresponde.',
          'Comprueba la ruta: las posiciones correctas quedarán bloqueadas y solo corregirás las pendientes.',
        ]}
        completion="todas las acciones queden en una secuencia que se pueda seguir."
      />
      {privacyNote && <p className="interaction-privacy"><strong>Cuida tu privacidad:</strong> {privacyNote}</p>}

      <div className="sequence-status" aria-live="polite">
        <div><span>Ruta actual</span><strong>De la primera acción a la última</strong></div>
        {checked && <p>{correctPositions} de {items.length} posiciones correctas · Las correctas no se moverán</p>}
      </div>

      <ol className="sequence-pieces" aria-label="Acciones asignadas a pasos">
        {orderedItems.map((item, index) => {
          const isCorrect = checked && item.id === expectedOrder[index]
          const pieceIndex = items.findIndex((candidate) => candidate.id === item.id)
          return (
            <li
              className={`${isCorrect ? 'correct-position' : ''} ${checked && !isCorrect ? 'needs-review' : ''}`}
              key={item.id}
            >
              <div className="sequence-piece-top">
                <span className="sequence-position">Paso {index + 1}</span>
                {checked && <span className="sequence-verdict">{isCorrect ? 'En su lugar' : 'Revisar posición'}</span>}
              </div>
              <PuzzlePieceImage
                visual={visual}
                pieceIndex={pieceIndex}
                label={`Ilustración del paso: ${item.label}`}
              />
              <span className="sequence-copy"><strong>{item.label}</strong><small>{item.detail}</small></span>
              {!completed && (
                isCorrect ? (
                  <span className="sequence-locked" role="status">
                    <PuzzleIcon name="lock" size={17} /> Posición confirmada
                  </span>
                ) : (
                  <label className="sequence-placement">
                    <span>Ubicar esta acción en</span>
                    <select
                      aria-label={`Ubicar ${item.label} en otro paso`}
                      value={index}
                      onChange={(event) => updateOrder(placeItemAtPosition(
                        activeOrder,
                        item.id,
                        Number(event.target.value),
                      ))}
                    >
                      {activeOrder.map((_, targetIndex) => (
                        <option
                          value={targetIndex}
                          disabled={lockedPositions[targetIndex]}
                          key={targetIndex}
                        >
                          Paso {targetIndex + 1}{lockedPositions[targetIndex] ? ' · confirmado' : ''}
                        </option>
                      ))}
                    </select>
                  </label>
                )
              )}
            </li>
          )
        })}
      </ol>

      <p className="puzzle-video-cue"><PuzzleIcon name="play" size={16} /> Concepto para aplicar: {visual.videoCue}</p>

      {checked && !solved && <p className="ordering-feedback" role="alert">Las posiciones correctas quedaron bloqueadas. En las tarjetas marcadas para revisar, elige el paso exacto; solo se intercambiarán esas dos tarjetas.</p>}
      {checked && solved && !completed && <p className="activity-feedback" role="status">La secuencia ya está correcta. Confirma la ruta para guardarla.</p>}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
      {completed ? (
        <p className="puzzle-completed" role="status"><PuzzleIcon name="check" size={16} /> Ruta construida correctamente</p>
      ) : (
        <div className="ordering-actions">
          <button className="btn btn-primary" type="button" disabled={saving} onClick={checkOrder}>{saving ? 'Guardando…' : checked && solved ? 'Confirmar la ruta' : 'Comprobar la ruta'}</button>
          <button className="btn btn-outline-primary" type="button" onClick={resetOrder}>Volver a empezar</button>
        </div>
      )}
    </div>
  )
}
