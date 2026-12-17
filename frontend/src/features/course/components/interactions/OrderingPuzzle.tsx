import { useEffect, useMemo, useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionItem } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { PuzzleScoreboard } from './PuzzleScoreboard'
import { shufflePieces } from './puzzleShuffle'
import { usePieceDrag } from './usePieceDrag'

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
  onCompletion: (completed: boolean, itemIds?: string[]) => Promise<void>
}

interface Rejection {
  pieceId: string
  slotIndex: number
}

const REJECTION_MS = 650
const slotZoneId = (index: number) => `paso-${index}`
const slotFromZoneId = (zoneId: string) => Number(zoneId.replace('paso-', ''))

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
  const expectedOrder = useMemo(() => items.map((item) => item.id), [items])
  const [mistakes, setMistakes] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [hintSlot, setHintSlot] = useState<number | null>(null)
  const [rejection, setRejection] = useState<Rejection | null>(null)
  const [message, setMessage] = useState<{ text: string, tone: 'error' | 'info' } | null>(null)

  // Una acción solo queda en un paso si es su posición correcta.
  const placedIds = completed
    ? expectedOrder
    : expectedOrder.filter((itemId) => orderedItemIds.includes(itemId))
  const isPlaced = (itemId: string) => placedIds.includes(itemId)
  const trayPieces = useMemo(() => shufflePieces(items), [items])
  const loosePieces = trayPieces.filter((piece) => !isPlaced(piece.id))
  const solved = items.length > 0 && placedIds.length === items.length

  useEffect(() => {
    if (!rejection) return undefined
    const timer = window.setTimeout(() => setRejection(null), REJECTION_MS)
    return () => window.clearTimeout(timer)
  }, [rejection])

  const placePiece = (pieceId: string, zoneId: string) => {
    const slotIndex = slotFromZoneId(zoneId)
    const expectedId = expectedOrder[slotIndex]
    if (completed || saving || expectedId === undefined || isPlaced(expectedId)) return
    const piece = items.find((item) => item.id === pieceId)
    setHintSlot(null)
    if (pieceId !== expectedId) {
      setMistakes((current) => current + 1)
      setRejection({ pieceId, slotIndex })
      setMessage({
        tone: 'error',
        text: `«${piece?.label ?? 'Esa acción'}» no va en el paso ${slotIndex + 1}. Piensa qué necesita ocurrir antes y qué puede esperar.`,
      })
      return
    }
    const nextPlaced = expectedOrder.filter((itemId) => itemId === pieceId || isPlaced(itemId))
    setMessage({ tone: 'info', text: `¡Encaja! «${piece?.label ?? 'La acción'}» es el paso ${slotIndex + 1}.` })
    onChange(nextPlaced)
    if (nextPlaced.length === expectedOrder.length) void onCompletion(true, nextPlaced)
  }

  const drag = usePieceDrag({ disabled: completed || saving, onDrop: placePiece })

  const giveHint = () => {
    const piece = loosePieces.find((candidate) => candidate.id === drag.heldId) ?? loosePieces[0]
    if (!piece) return
    const slotIndex = expectedOrder.indexOf(piece.id)
    setHintsUsed((current) => current + 1)
    drag.setHeldId(piece.id)
    setHintSlot(slotIndex)
    setMessage({ tone: 'info', text: `Pista: «${piece.label}» corresponde al paso ${slotIndex + 1}.` })
  }

  const heldPiece = items.find((item) => item.id === drag.heldId)

  return (
    <div className="ordering-puzzle route-puzzle">
      <PuzzleGuide
        icon="sequence"
        title="Arma la ruta paso a paso"
        summary={prompt}
        steps={[
          'Lee todas las piezas antes de mover ninguna.',
          'Arrastra cada acción al paso que le corresponde, o púlsala y luego pulsa el paso.',
          'Solo encajan las acciones en su paso correcto: completa toda la ruta.',
        ]}
        completion="todas las acciones formen una ruta que se pueda seguir."
      />
      {privacyNote && <p className="interaction-privacy"><strong>Cuida tu privacidad:</strong> {privacyNote}</p>}

      {!completed && (
        <PuzzleScoreboard
          placed={placedIds.length}
          total={items.length}
          mistakes={mistakes}
          hintsUsed={hintsUsed}
          hintDisabled={saving || solved}
          onHint={giveHint}
        />
      )}

      <ol className="route-track" aria-label="Ruta de pasos">
        {expectedOrder.map((itemId, slotIndex) => {
          const item = items.find((candidate) => candidate.id === itemId)
          const filled = isPlaced(itemId)
          return (
            <li className={`route-stop ${filled ? 'is-filled' : ''}`} key={itemId}>
              <span className="route-stop-number" aria-hidden="true">{slotIndex + 1}</span>
              {filled && item ? (
                <div className="route-slot is-filled" aria-label={`Paso ${slotIndex + 1}: ${item.label}`}>
                  <PuzzlePieceImage visual={visual} pieceIndex={slotIndex} label={`Ilustración del paso: ${item.label}`} />
                  <span className="route-piece-copy"><strong>{item.label}</strong><small>{item.detail}</small></span>
                  <PuzzleIcon name="lock" size={16} />
                </div>
              ) : (
                <button
                  className={`route-slot ${rejection?.slotIndex === slotIndex ? 'is-rejected' : ''} ${hintSlot === slotIndex ? 'is-hinted' : ''}`}
                  type="button"
                  disabled={completed || saving || !drag.heldId}
                  aria-label={heldPiece
                    ? `Colocar «${heldPiece.label}» en el paso ${slotIndex + 1}`
                    : `Paso ${slotIndex + 1}, vacío`}
                  {...drag.zoneProps(slotZoneId(slotIndex), filled)}
                >
                  <PuzzleIcon name="puzzle" size={20} />
                  <span>{heldPiece ? 'Pulsa para colocar aquí' : `Suelta aquí el paso ${slotIndex + 1}`}</span>
                </button>
              )}
            </li>
          )
        })}
      </ol>

      {!completed && loosePieces.length > 0 && (
        <section className="jigsaw-tray route-tray" aria-label="Acciones por ubicar">
          <h4><PuzzleIcon name="mosaic" size={18} /> Acciones por ubicar</h4>
          <div>
            {loosePieces.map((piece) => (
              <button
                className={`route-piece ${drag.heldId === piece.id ? 'is-held' : ''} ${rejection?.pieceId === piece.id ? 'is-rejected' : ''}`}
                aria-label={`Acción: ${piece.label}. ${piece.detail}`}
                key={piece.id}
                {...drag.pieceProps(piece.id)}
              >
                <PuzzlePieceImage
                  visual={visual}
                  pieceIndex={expectedOrder.indexOf(piece.id)}
                  label={`Ilustración de la acción: ${piece.label}`}
                />
                <span className="route-piece-copy"><strong>{piece.label}</strong><small>{piece.detail}</small></span>
              </button>
            ))}
          </div>
        </section>
      )}

      <details className="puzzle-video-cue"><summary><PuzzleIcon name="play" size={16} /> Recordar la idea del video</summary><p>{visual.videoCue}</p></details>

      {!completed && message && (
        <p className={message.tone === 'error' ? 'ordering-feedback' : 'puzzle-live-note'} role="status">{message.text}</p>
      )}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
      {completed ? (
        <p className="puzzle-completed" role="status"><PuzzleIcon name="check" size={16} /> Ruta construida correctamente</p>
      ) : solved && (
        <button className="btn btn-primary puzzle-check-button" type="button" disabled={saving} onClick={() => void onCompletion(true, placedIds)}>
          {saving ? 'Guardando tu ruta…' : 'Guardar la ruta'}
        </button>
      )}
    </div>
  )
}
