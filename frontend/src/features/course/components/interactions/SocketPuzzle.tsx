import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { PuzzleScoreboard, PuzzleStars, starsFor } from './PuzzleScoreboard'
import { shufflePieces } from './puzzleShuffle'
import { usePieceDrag } from './usePieceDrag'

export interface SocketZone {
  id: string
  title: string
  detail?: string
  image?: ReactNode
  /** Cuántas piezas caben en el hueco. Por defecto, las piezas correctas que le corresponden. */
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
  /** Pieza → hueco correcto. Las piezas que no aparecen aquí son piezas trampa. */
  solution: Record<string, string>
  completed: boolean
  saving: boolean
  feedback?: string
  trayTitle: string
  completedLabel: string
  /** Ilustración que acompaña la idea aprendida al terminar. */
  visual?: CoursePuzzleVisual
  before?: ReactNode
  rejectReason?: (pieceId: string, zoneId: string) => string | undefined
  onPlaced?: (placements: Record<string, string>) => void
  onSolved: (placements: Record<string, string>) => void | Promise<void>
}

export const MAX_CHECKS = 3
export const TRAY_ZONE = '__bandeja__'
const REJECTION_MS = 900

/**
 * Tablero de encaje con comprobación: las piezas se colocan libremente (arrastrando
 * o tomándolas y pulsando un hueco) y solo al pulsar «Comprobar» se sabe cuáles son
 * correctas. Las correctas quedan fijas; las demás vuelven a la bandeja con el motivo.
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
  visual,
  before,
  rejectReason,
  onPlaced,
  onSolved,
}: SocketPuzzleProps) {
  const [placements, setPlacements] = useState<Record<string, string>>({})
  const [locked, setLocked] = useState<string[]>([])
  const [checksLeft, setChecksLeft] = useState(MAX_CHECKS)
  const [failedChecks, setFailedChecks] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [bounced, setBounced] = useState<string[]>([])
  const [reasons, setReasons] = useState<string[]>([])
  const [note, setNote] = useState<string | null>(null)
  const [stars, setStars] = useState<number | null>(null)

  const requiredIds = Object.keys(solution)
  const visiblePlacements = completed ? solution : placements
  const isLocked = (pieceId: string) => completed || locked.includes(pieceId)
  const lockedCount = completed ? requiredIds.length : requiredIds.filter((pieceId) => locked.includes(pieceId)).length
  const solved = requiredIds.length > 0 && lockedCount === requiredIds.length
  const outOfChecks = !completed && !solved && checksLeft === 0
  const trayPieces = useMemo(() => shufflePieces(pieces), [pieces])
  const loosePieces = trayPieces.filter((piece) => !visiblePlacements[piece.id])
  const pieceById = (pieceId: string) => pieces.find((piece) => piece.id === pieceId)
  const capacityOf = (zone: SocketZone) =>
    zone.capacity ?? Math.max(1, requiredIds.filter((pieceId) => solution[pieceId] === zone.id).length)
  const idsIn = (source: Record<string, string>, zoneId: string) =>
    Object.keys(source).filter((pieceId) => source[pieceId] === zoneId)
  const totalCapacity = zones.reduce((sum, zone) => sum + capacityOf(zone), 0)
  const boardFull = Object.keys(placements).length >= totalCapacity

  useEffect(() => {
    if (!bounced.length) return undefined
    const timer = window.setTimeout(() => setBounced([]), REJECTION_MS)
    return () => window.clearTimeout(timer)
  }, [bounced])

  const blocked = completed || saving || solved || outOfChecks

  const movePiece = (pieceId: string, zoneId: string) => {
    if (blocked || isLocked(pieceId)) return
    setReasons([])
    if (zoneId === TRAY_ZONE) {
      setPlacements((current) => {
        const next = { ...current }
        delete next[pieceId]
        return next
      })
      setNote(null)
      return
    }
    const zone = zones.find((candidate) => candidate.id === zoneId)
    if (!zone || placements[pieceId] === zoneId) return
    const next = { ...placements }
    delete next[pieceId]
    const occupants = idsIn(next, zoneId)
    if (occupants.length >= capacityOf(zone)) {
      const movable = occupants.find((occupant) => !locked.includes(occupant))
      if (!movable) {
        setNote(`«${zone.title}» ya está completo.`)
        return
      }
      delete next[movable]
    }
    next[pieceId] = zoneId
    setPlacements(next)
    setNote(null)
  }

  const drag = usePieceDrag({ disabled: blocked, onDrop: movePiece })
  const heldPiece = drag.heldId ? pieceById(drag.heldId) : undefined
  const heldIsPlaced = Boolean(drag.heldId && placements[drag.heldId])
  /** Área donde se puede soltar arrastrando, sin capturar clics (los clics van a los huecos). */
  const dropArea = (zoneId: string) => {
    if (blocked) return {}
    const { onClick, ...attributes } = drag.zoneProps(zoneId)
    void onClick
    return attributes
  }

  const finish = (finalPlacements: Record<string, string>, failed: number, hints: number) => {
    setStars(starsFor(failed, hints))
    const correct = Object.fromEntries(requiredIds.map((pieceId) => [pieceId, finalPlacements[pieceId]]))
    onPlaced?.(correct)
    void onSolved(correct)
  }

  const check = () => {
    if (blocked || !boardFull) return
    drag.setHeldId(null)
    const wrong = Object.keys(placements).filter((pieceId) => solution[pieceId] !== placements[pieceId])
    const nextLocked = Array.from(new Set([...locked, ...Object.keys(placements).filter((pieceId) => !wrong.includes(pieceId))]))
    setLocked(nextLocked)
    if (!wrong.length) {
      setNote(null)
      setReasons([])
      finish(placements, failedChecks, hintsUsed)
      return
    }
    const kept = Object.fromEntries(Object.entries(placements).filter(([pieceId]) => !wrong.includes(pieceId)))
    setPlacements(kept)
    setBounced(wrong)
    setFailedChecks((current) => current + 1)
    setChecksLeft((current) => current - 1)
    onPlaced?.(Object.fromEntries(Object.entries(kept).filter(([pieceId]) => solution[pieceId])))
    const why = wrong
      .map((pieceId) => rejectReason?.(pieceId, placements[pieceId]))
      .filter((reason): reason is string => Boolean(reason))
    setReasons(Array.from(new Set(why)).slice(0, 3))
    setNote(wrong.length === 1
      ? '1 pieza no encajaba y volvió a la bandeja.'
      : `${wrong.length} piezas no encajaban y volvieron a la bandeja.`)
  }

  const giveHint = () => {
    if (blocked) return
    const pending = trayPieces.filter((piece) => solution[piece.id] && !locked.includes(piece.id))
    const piece = pending.find((candidate) => candidate.id === drag.heldId) ?? pending[0]
    if (!piece) return
    const zoneId = solution[piece.id]
    const zone = zones.find((candidate) => candidate.id === zoneId)
    const next = { ...placements }
    delete next[piece.id]
    if (zone && idsIn(next, zoneId).length >= capacityOf(zone)) {
      const movable = idsIn(next, zoneId).find((occupant) => !locked.includes(occupant))
      if (movable) delete next[movable]
    }
    next[piece.id] = zoneId
    const nextLocked = [...locked, piece.id]
    const nextHints = hintsUsed + 1
    setPlacements(next)
    setLocked(nextLocked)
    setHintsUsed(nextHints)
    setReasons([])
    drag.setHeldId(null)
    setNote(`Pista: «${piece.label}» va en «${zone?.title ?? ''}».`)
    if (requiredIds.every((pieceId) => nextLocked.includes(pieceId))) finish(next, failedChecks, nextHints)
  }

  const restart = () => {
    setPlacements({})
    setLocked([])
    setChecksLeft(MAX_CHECKS)
    setReasons([])
    setNote('Tablero reiniciado. Tienes otras 3 comprobaciones.')
    drag.setHeldId(null)
  }

  const renderPiece = (piece: SocketPiece, inZone: boolean) => {
    if (isLocked(piece.id) && inZone) {
      return (
        <span className="socket-piece is-locked" key={piece.id}>
          <PuzzleIcon name="check" size={16} />
          <span>{piece.label}</span>
        </span>
      )
    }
    return (
      <button
        className={`socket-piece ${inZone ? 'is-placed' : ''} ${drag.heldId === piece.id ? 'is-held' : ''} ${bounced.includes(piece.id) ? 'is-rejected' : ''}`}
        aria-label={`Pieza: ${piece.label}`}
        key={piece.id}
        {...drag.pieceProps(piece.id)}
      >
        {!inZone && piece.image}
        <span className="socket-piece-copy">
          <strong>{piece.label}</strong>
          {!inZone && piece.detail && <small>{piece.detail}</small>}
        </span>
      </button>
    )
  }

  return (
    <div className={`socket-puzzle socket-puzzle-${variant}`}>
      <PuzzleGuide icon={guide.icon} title={guide.title} summary={guide.summary} />

      {!completed && !solved && (
        <PuzzleScoreboard
          placed={lockedCount}
          total={requiredIds.length}
          checksLeft={checksLeft}
          maxChecks={MAX_CHECKS}
          hintsUsed={hintsUsed}
          hintDisabled={blocked}
          onHint={giveHint}
        />
      )}

      {before}

      <section className="socket-board" aria-label="Tablero">
        {zones.map((zone) => {
          const placed = idsIn(visiblePlacements, zone.id).map(pieceById).filter((piece): piece is SocketPiece => Boolean(piece))
          const capacity = capacityOf(zone)
          const full = placed.length >= capacity
          return (
            <article className={`socket-zone ${full ? 'is-full' : ''}`} key={zone.id}>
              {zone.image}
              <div className="socket-zone-copy">
                <strong>{zone.title}</strong>
                {zone.detail && <small>{zone.detail}</small>}
              </div>
              <div className="socket-zone-slots" {...dropArea(zone.id)}>
                {placed.map((piece) => renderPiece(piece, true))}
                {!full && Array.from({ length: capacity - placed.length - 1 }, (_, holeIndex) => (
                  <span className="socket-hole is-spare" aria-hidden="true" key={holeIndex}>
                    <PuzzleIcon name="puzzle" size={18} />
                  </span>
                ))}
                {!full && (
                  <button
                    className="socket-hole"
                    type="button"
                    disabled={blocked || !heldPiece}
                    {...drag.zoneProps(zone.id)}
                  >
                    <PuzzleIcon name="puzzle" size={18} />
                    <span>{heldPiece ? 'Pulsa para colocar aquí' : 'Suelta aquí una pieza'}</span>
                    <span className="visually-hidden">
                      {heldPiece ? ` «${heldPiece.label}» en «${zone.title}»` : ` en «${zone.title}»`}
                    </span>
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </section>

      {!completed && !solved && (
        <section className="jigsaw-tray socket-tray" aria-label={trayTitle} {...dropArea(TRAY_ZONE)}>
          <h4><PuzzleIcon name="mosaic" size={18} /> {trayTitle} <small>Arrastra cada pieza a su hueco y pulsa «Comprobar»</small></h4>
          <div>
            {loosePieces.map((piece) => renderPiece(piece, false))}
            {heldIsPlaced && (
              <button className="btn btn-outline-secondary socket-return" type="button" {...drag.zoneProps(TRAY_ZONE)}>
                Devolver a la bandeja
              </button>
            )}
          </div>
        </section>
      )}

      {!completed && note && (
        <p className={reasons.length ? 'matching-feedback' : 'puzzle-live-note'} role="status">{note}</p>
      )}
      {!completed && reasons.length > 0 && (
        <ul className="puzzle-reasons">
          {reasons.map((reason) => <li key={reason}>{reason}</li>)}
        </ul>
      )}

      {!completed && !solved && !outOfChecks && (
        <button className="btn btn-primary puzzle-check-button" type="button" disabled={saving || !boardFull} onClick={check}>
          <PuzzleIcon name="check" size={16} /> Comprobar
        </button>
      )}
      {outOfChecks && (
        <div className="puzzle-out-of-checks" role="status">
          <p>Se acabaron las comprobaciones. Revisa los motivos y vuelve a intentarlo.</p>
          <button className="btn btn-primary" type="button" onClick={restart}>Empezar de nuevo</button>
        </div>
      )}

      {(completed || solved) && (
        <div className="puzzle-learned" role="status">
          {visual && <PuzzlePieceImage visual={visual} pieceIndex={3} label="Ilustración del tema" />}
          <div>
            <strong><PuzzleIcon name="check" size={16} /> {completedLabel}</strong>
            {stars !== null && <PuzzleStars stars={stars} />}
            {feedback && <p className="activity-feedback">{feedback}</p>}
          </div>
          {!completed && (
            <button className="btn btn-primary puzzle-check-button" type="button" disabled={saving} onClick={() => finish(placements, failedChecks, hintsUsed)}>
              {saving ? 'Guardando…' : 'Guardar'}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
