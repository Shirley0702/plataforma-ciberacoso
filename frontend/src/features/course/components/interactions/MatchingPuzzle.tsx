import { useEffect, useMemo, useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionItem } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { PuzzleScoreboard } from './PuzzleScoreboard'
import { shufflePieces } from './puzzleShuffle'
import { usePieceDrag } from './usePieceDrag'

interface MatchingPuzzleProps {
  items: InteractionItem[]
  matches: Record<string, string>
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (matches: Record<string, string>) => void
  onCompletion: (completed: boolean, matches?: Record<string, string>) => Promise<void>
}

interface Rejection {
  pieceId: string
  zoneId: string
}

const REJECTION_MS = 650

export function MatchingPuzzle({
  items,
  matches,
  prompt,
  visual,
  completed,
  feedback,
  saving,
  onChange,
  onCompletion,
}: MatchingPuzzleProps) {
  const [mistakes, setMistakes] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [hintZoneId, setHintZoneId] = useState<string | null>(null)
  const [rejection, setRejection] = useState<Rejection | null>(null)
  const [message, setMessage] = useState<{ text: string, tone: 'error' | 'info' } | null>(null)

  // Solo se conservan las piezas bien encajadas: una pieza incorrecta nunca entra en el hueco.
  const placed = completed
    ? Object.fromEntries(items.map((item) => [item.id, item.id]))
    : Object.fromEntries(Object.entries(matches).filter(([clueId, meaningId]) => clueId === meaningId))
  const placedCount = items.filter((item) => placed[item.id]).length
  const trayPieces = useMemo(() => shufflePieces(items), [items])
  const loosePieces = trayPieces.filter((piece) => !placed[piece.id])
  const solved = items.length > 0 && placedCount === items.length

  useEffect(() => {
    if (!rejection) return undefined
    const timer = window.setTimeout(() => setRejection(null), REJECTION_MS)
    return () => window.clearTimeout(timer)
  }, [rejection])

  const placePiece = (pieceId: string, zoneId: string) => {
    if (completed || saving || placed[zoneId]) return
    const clue = items.find((item) => item.id === zoneId)
    setHintZoneId(null)
    if (pieceId !== zoneId) {
      setMistakes((current) => current + 1)
      setRejection({ pieceId, zoneId })
      setMessage({ tone: 'error', text: `Esa explicación no encaja con «${clue?.label ?? 'esta señal'}». Vuelve a leer la señal y prueba con otra pieza.` })
      return
    }
    const nextMatches = { ...placed, [zoneId]: pieceId }
    setMessage({ tone: 'info', text: `¡Encaja! «${clue?.label ?? 'La señal'}» quedó conectada con su explicación.` })
    onChange(nextMatches)
    if (items.every((item) => nextMatches[item.id] === item.id)) {
      void onCompletion(true, nextMatches)
    }
  }

  const drag = usePieceDrag({ disabled: completed || saving, onDrop: placePiece })

  const giveHint = () => {
    const piece = loosePieces.find((candidate) => candidate.id === drag.heldId) ?? loosePieces[0]
    if (!piece) return
    setHintsUsed((current) => current + 1)
    drag.setHeldId(piece.id)
    setHintZoneId(piece.id)
    const clue = items.find((item) => item.id === piece.id)
    setMessage({ tone: 'info', text: `Pista: la pieza seleccionada encaja junto a «${clue?.label ?? ''}».` })
  }

  const heldPiece = items.find((item) => item.id === drag.heldId)

  return (
    <div className="matching-puzzle jigsaw-puzzle">
      <PuzzleGuide
        icon="connect"
        title="Encaja cada explicación junto a su señal"
        summary={prompt}
        steps={[
          'Arrastra una pieza de la bandeja hasta el hueco de una señal.',
          'Si no tienes ratón, pulsa la pieza y luego pulsa el hueco.',
          'Solo encajan las piezas correctas: piensa antes de soltar.',
        ]}
        completion={`encajes las ${items.length} piezas en el tablero.`}
      />

      {!completed && (
        <PuzzleScoreboard
          placed={placedCount}
          total={items.length}
          mistakes={mistakes}
          hintsUsed={hintsUsed}
          hintDisabled={saving || solved}
          onHint={giveHint}
        />
      )}

      <section className="jigsaw-board" aria-label="Tablero de señales">
        {items.map((item, index) => {
          const filled = Boolean(placed[item.id])
          const rejected = rejection?.zoneId === item.id
          const zone = drag.zoneProps(item.id, filled)
          return (
            <div className={`jigsaw-row ${filled ? 'is-filled' : ''}`} key={item.id}>
              <div className="jigsaw-clue">
                <PuzzlePieceImage
                  visual={visual}
                  pieceIndex={index}
                  label={`Ilustración de la señal: ${item.label}`}
                />
                <strong>{item.label}</strong>
              </div>
              {filled ? (
                <div className="jigsaw-socket is-filled" aria-label={`Hueco de «${item.label}», completo`}>
                  <span className="jigsaw-piece is-locked">
                    <PuzzleIcon name="check" size={18} />
                    <span>{item.detail}</span>
                  </span>
                </div>
              ) : (
                <button
                  className={`jigsaw-socket ${rejected ? 'is-rejected' : ''} ${hintZoneId === item.id ? 'is-hinted' : ''}`}
                  type="button"
                  disabled={completed || saving || !drag.heldId}
                  aria-label={heldPiece
                    ? `Colocar la pieza seleccionada junto a «${item.label}»`
                    : `Hueco vacío de «${item.label}»`}
                  {...zone}
                >
                  <PuzzleIcon name="puzzle" size={20} />
                  <span>{heldPiece ? 'Pulsa para colocar aquí' : 'Suelta aquí una pieza'}</span>
                </button>
              )}
            </div>
          )
        })}
      </section>

      {!completed && loosePieces.length > 0 && (
        <section className="jigsaw-tray" aria-label="Bandeja de piezas">
          <h4><PuzzleIcon name="mosaic" size={18} /> Piezas sueltas</h4>
          <div>
            {loosePieces.map((piece) => {
              const props = drag.pieceProps(piece.id)
              const rejected = rejection?.pieceId === piece.id
              return (
                <button
                  className={`jigsaw-piece ${drag.heldId === piece.id ? 'is-held' : ''} ${rejected ? 'is-rejected' : ''}`}
                  aria-label={`Pieza: ${piece.detail}`}
                  key={piece.id}
                  {...props}
                >
                  <span>{piece.detail}</span>
                </button>
              )
            })}
          </div>
        </section>
      )}

      <details className="puzzle-video-cue"><summary><PuzzleIcon name="play" size={16} /> Recordar la idea del video</summary><p>{visual.videoCue}</p></details>

      {!completed && message && (
        <p className={message.tone === 'error' ? 'matching-feedback' : 'puzzle-live-note'} role="status">{message.text}</p>
      )}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
      {completed ? (
        <p className="puzzle-completed" role="status"><PuzzleIcon name="check" size={16} /> Tablero completo</p>
      ) : solved && (
        <button className="btn btn-primary puzzle-check-button" type="button" disabled={saving} onClick={() => void onCompletion(true, placed)}>
          {saving ? 'Guardando tu tablero…' : 'Guardar el tablero'}
        </button>
      )}
    </div>
  )
}
