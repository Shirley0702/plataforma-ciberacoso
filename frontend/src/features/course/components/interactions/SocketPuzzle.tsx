import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzleScoreboard } from './PuzzleScoreboard'
import { shufflePieces } from './puzzleShuffle'
import { usePieceDrag } from './usePieceDrag'

export interface SocketZone {
  id: string
  title: string
  detail?: string
  image?: ReactNode
  /** Cuántas piezas caben en el hueco. Por defecto, una. */
  capacity?: number
}

export interface SocketPiece {
  id: string
  label: string
  detail?: string
  image?: ReactNode
}

interface SocketPuzzleProps {
  variant: string
  guide: { icon: string, title: string, summary: string }
  zones: SocketZone[]
  pieces: SocketPiece[]
  /** Pieza → hueco correcto. Las piezas que no aparecen aquí son distractores. */
  solution: Record<string, string>
  completed: boolean
  saving: boolean
  feedback?: string
  trayTitle: string
  completedLabel: string
  before?: ReactNode
  rejectReason?: (pieceId: string, zoneId: string) => string | undefined
  onPlaced?: (placements: Record<string, string>) => void
  onSolved: (placements: Record<string, string>) => void | Promise<void>
}

const REJECTION_MS = 650

/**
 * Tablero genérico de encaje: las piezas se arrastran (o se toman y colocan)
 * hasta un hueco, y solo encajan las que pertenecen a ese hueco.
 */
export function SocketPuzzle({
  variant,
  guide,
  zones,
  pieces,
  solution,
  completed,
  saving,
  feedback,
  trayTitle,
  completedLabel,
  before,
  rejectReason,
  onPlaced,
  onSolved,
}: SocketPuzzleProps) {
  const [placements, setPlacements] = useState<Record<string, string>>({})
  const [mistakes, setMistakes] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [hintZoneId, setHintZoneId] = useState<string | null>(null)
  const [rejection, setRejection] = useState<{ pieceId: string, zoneId: string } | null>(null)
  const [message, setMessage] = useState<{ text: string, tone: 'error' | 'info' } | null>(null)

  const visiblePlacements = completed ? solution : placements
  const requiredIds = Object.keys(solution)
  const placedCount = requiredIds.filter((pieceId) => visiblePlacements[pieceId]).length
  const solved = requiredIds.length > 0 && placedCount === requiredIds.length
  const trayPieces = useMemo(() => shufflePieces(pieces), [pieces])
  const loosePieces = trayPieces.filter((piece) => !visiblePlacements[piece.id])
  const pieceById = (pieceId: string) => pieces.find((piece) => piece.id === pieceId)
  const piecesIn = (zoneId: string) => pieces.filter((piece) => visiblePlacements[piece.id] === zoneId)
  const capacityOf = (zone: SocketZone) => zone.capacity ?? 1

  useEffect(() => {
    if (!rejection) return undefined
    const timer = window.setTimeout(() => setRejection(null), REJECTION_MS)
    return () => window.clearTimeout(timer)
  }, [rejection])

  const placePiece = (pieceId: string, zoneId: string) => {
    const zone = zones.find((candidate) => candidate.id === zoneId)
    if (!zone || completed || saving || visiblePlacements[pieceId]) return
    if (piecesIn(zoneId).length >= capacityOf(zone)) return
    setHintZoneId(null)
    if (solution[pieceId] !== zoneId) {
      setMistakes((current) => current + 1)
      setRejection({ pieceId, zoneId })
      setMessage({
        tone: 'error',
        text: rejectReason?.(pieceId, zoneId) ?? 'Esa pieza no encaja ahí. Prueba con otra.',
      })
      return
    }
    const nextPlacements = { ...placements, [pieceId]: zoneId }
    setPlacements(nextPlacements)
    setMessage({ tone: 'info', text: '¡Encaja!' })
    onPlaced?.(nextPlacements)
    if (requiredIds.every((requiredId) => nextPlacements[requiredId])) void onSolved(nextPlacements)
  }

  const drag = usePieceDrag({ disabled: completed || saving, onDrop: placePiece })
  const heldPiece = drag.heldId ? pieceById(drag.heldId) : undefined

  const giveHint = () => {
    const pending = loosePieces.filter((piece) => solution[piece.id])
    const piece = pending.find((candidate) => candidate.id === drag.heldId) ?? pending[0]
    if (!piece) return
    const zone = zones.find((candidate) => candidate.id === solution[piece.id])
    setHintsUsed((current) => current + 1)
    drag.setHeldId(piece.id)
    setHintZoneId(zone?.id ?? null)
    setMessage({ tone: 'info', text: `Pista: esta pieza va en «${zone?.title ?? ''}».` })
  }

  return (
    <div className={`socket-puzzle socket-puzzle-${variant}`}>
      <PuzzleGuide icon={guide.icon} title={guide.title} summary={guide.summary} />

      {!completed && (
        <PuzzleScoreboard
          placed={placedCount}
          total={requiredIds.length}
          mistakes={mistakes}
          hintsUsed={hintsUsed}
          hintDisabled={saving || solved}
          onHint={giveHint}
        />
      )}

      {before}

      <section className="socket-board" aria-label="Tablero">
        {zones.map((zone) => {
          const placed = piecesIn(zone.id)
          const full = placed.length >= capacityOf(zone)
          return (
            <article className={`socket-zone ${full ? 'is-full' : ''}`} key={zone.id}>
              {zone.image}
              <div className="socket-zone-copy">
                <strong>{zone.title}</strong>
                {zone.detail && <small>{zone.detail}</small>}
              </div>
              <div className="socket-zone-slots">
                {placed.map((piece) => (
                  <span className="socket-piece is-locked" key={piece.id}>
                    <PuzzleIcon name="check" size={16} />
                    <span>{piece.label}</span>
                  </span>
                ))}
                {!full && Array.from({ length: capacityOf(zone) - placed.length - 1 }, (_, holeIndex) => (
                  <span className="socket-hole is-spare" aria-hidden="true" key={holeIndex} {...drag.zoneProps(zone.id)}>
                    <PuzzleIcon name="puzzle" size={18} />
                  </span>
                ))}
                {!full && (
                  <button
                    className={`socket-hole ${rejection?.zoneId === zone.id ? 'is-rejected' : ''} ${hintZoneId === zone.id ? 'is-hinted' : ''}`}
                    type="button"
                    disabled={completed || saving || !heldPiece}
                    aria-label={heldPiece
                      ? `Colocar «${heldPiece.label}» en «${zone.title}»`
                      : `Hueco vacío de «${zone.title}»`}
                    {...drag.zoneProps(zone.id)}
                  >
                    <PuzzleIcon name="puzzle" size={18} />
                    <span>{heldPiece ? 'Pulsa para colocar aquí' : 'Suelta aquí una pieza'}</span>
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </section>

      {!completed && !solved && loosePieces.length > 0 && (
        <section className="jigsaw-tray socket-tray" aria-label={trayTitle}>
          <h4><PuzzleIcon name="mosaic" size={18} /> {trayTitle} <small>Arrástralas o púlsalas y luego pulsa su hueco</small></h4>
          <div>
            {loosePieces.map((piece) => (
              <button
                className={`socket-piece ${drag.heldId === piece.id ? 'is-held' : ''} ${rejection?.pieceId === piece.id ? 'is-rejected' : ''}`}
                aria-label={`Pieza: ${piece.label}`}
                key={piece.id}
                {...drag.pieceProps(piece.id)}
              >
                {piece.image}
                <span className="socket-piece-copy">
                  <strong>{piece.label}</strong>
                  {piece.detail && <small>{piece.detail}</small>}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {!completed && message && (
        <p className={message.tone === 'error' ? 'matching-feedback' : 'puzzle-live-note'} role="status">{message.text}</p>
      )}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
      {completed ? (
        <p className="puzzle-completed" role="status"><PuzzleIcon name="check" size={16} /> {completedLabel}</p>
      ) : solved && (
        <button className="btn btn-primary puzzle-check-button" type="button" disabled={saving} onClick={() => void onSolved(placements)}>
          {saving ? 'Guardando…' : 'Guardar'}
        </button>
      )}
    </div>
  )
}
