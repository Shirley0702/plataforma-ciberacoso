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
  /** Paso del puzzle en el que aparece el hueco (por defecto, el primero). */
  stage?: number
  /** Texto propio del hueco vacío; si falta, se usa el del puzzle. */
  holeLabel?: string
}

export interface SocketPiece {
  id: string
  label: string
  detail?: string
  image?: ReactNode
  /** Paso del puzzle en el que la pieza aparece en la bandeja (por defecto, el primero). */
  stage?: number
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
  /** Texto del hueco vacío: dice qué tipo de pieza va ahí (p. ej. «Suelta una salida»). */
  holeLabel?: string
  /** Títulos de los pasos cuando el puzzle se resuelve por partes. */
  stages?: string[]
  completedLabel: string
  /** Ilustración que acompaña la idea aprendida al terminar. */
  visual?: CoursePuzzleVisual
  before?: ReactNode
  rejectReason?: (pieceId: string, zoneId: string) => string | undefined
  /** Pista conceptual para una pieza pendiente, sin decir dónde va. */
  hintFor?: (pieceId: string) => string | undefined
  onPlaced?: (placements: Record<string, string>) => void
  onSolved: (placements: Record<string, string>) => void | Promise<void>
}

export const MAX_CHECKS = 3
/** Una sola pista por puzzle: orienta, pero no resuelve. */
export const MAX_HINTS = 1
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
  holeLabel = 'Suelta aquí una pieza',
  stages,
  completedLabel,
  visual,
  before,
  rejectReason,
  hintFor,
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
  const [discarded, setDiscarded] = useState<string[]>([])

  const requiredIds = Object.keys(solution)
  const visiblePlacements = completed ? solution : placements
  const isLocked = (pieceId: string) => completed || locked.includes(pieceId)
  const lockedCount = completed ? requiredIds.length : requiredIds.filter((pieceId) => locked.includes(pieceId)).length
  const solved = requiredIds.length > 0 && lockedCount === requiredIds.length
  const outOfChecks = !completed && !solved && checksLeft === 0
  const trayPieces = useMemo(() => shufflePieces(pieces), [pieces])
  const stageCount = stages?.length ?? 1
  const pendingRequired = requiredIds.filter((pieceId) => !locked.includes(pieceId))
  const stage = completed || !pendingRequired.length
    ? stageCount - 1
    : Math.min(...pendingRequired.map((pieceId) => pieces.find((piece) => piece.id === pieceId)?.stage ?? 0))
  const stageZones = zones.filter((zone) => (zone.stage ?? 0) === stage)
  const shownZones = completed ? zones : zones.filter((zone) => (zone.stage ?? 0) <= stage)
  const loosePieces = trayPieces.filter((piece) =>
    !visiblePlacements[piece.id] && (piece.stage ?? 0) === stage && !discarded.includes(piece.id))
  const pieceById = (pieceId: string) => pieces.find((piece) => piece.id === pieceId)
  const capacityOf = (zone: SocketZone) =>
    zone.capacity ?? Math.max(1, requiredIds.filter((pieceId) => solution[pieceId] === zone.id).length)
  const idsIn = (source: Record<string, string>, zoneId: string) =>
    Object.keys(source).filter((pieceId) => source[pieceId] === zoneId)
  const stageCapacity = stageZones.reduce((sum, zone) => sum + capacityOf(zone), 0)
  const stagePlaced = Object.values(placements).filter((zoneId) => stageZones.some((zone) => zone.id === zoneId)).length
  const missing = Math.max(0, stageCapacity - stagePlaced)
  const boardFull = missing === 0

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
      setReasons([])
      if (requiredIds.every((pieceId) => nextLocked.includes(pieceId))) {
        setNote(null)
        finish(placements, failedChecks, hintsUsed)
      } else {
        setNote(`¡Bien! Sigue con el paso ${stage + 2}.`)
      }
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

  const hintsLeft = MAX_HINTS - hintsUsed
  /** La pista solo se abre después de intentarlo y fallar una comprobación. */
  const hintLocked = failedChecks === 0

  const giveHint = () => {
    if (blocked || hintLocked || hintsLeft <= 0) return
    const applyHint = (message: string) => {
      setHintsUsed((current) => current + 1)
      setReasons([])
      drag.setHeldId(null)
      setNote(`Pista: ${message}`)
    }
    // 1) Si quedan piezas trampa, la pista descarta una: reduce opciones sin dar la respuesta.
    const trap = loosePieces.find((piece) => !solution[piece.id])
      ?? trayPieces.find((piece) => !solution[piece.id] && (piece.stage ?? 0) === stage
        && placements[piece.id] && !discarded.includes(piece.id))
    if (trap) {
      setDiscarded((current) => [...current, trap.id])
      setPlacements((current) => {
        const next = { ...current }
        delete next[trap.id]
        return next
      })
      applyHint(`«${trap.label}» no sirve aquí. La quitamos de la bandeja.`)
      return
    }
    const pending = trayPieces.filter((piece) => solution[piece.id] && !locked.includes(piece.id) && (piece.stage ?? 0) === stage)
    const piece = pending.find((candidate) => candidate.id === drag.heldId) ?? pending[0]
    if (!piece) return
    // 2) Si la actividad tiene una pista conceptual, se usa esa.
    const clue = hintFor?.(piece.id)
    if (clue) {
      applyHint(`«${piece.label}»: ${clue}`)
      return
    }
    // 3) Si no, descarta la mitad de los huecos donde NO va, sin señalar el correcto.
    const openZones = stageZones.filter((zone) => zone.id !== solution[piece.id]
      && idsIn(placements, zone.id).filter((occupant) => locked.includes(occupant)).length < capacityOf(zone))
    const ruledOut = openZones.slice(0, Math.max(1, Math.ceil(openZones.length / 2)))
    if (!ruledOut.length) return
    const names = ruledOut.map((zone) => `«${zone.title}»`)
    const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} ni en ${names[names.length - 1]}` : names[0]
    applyHint(`«${piece.label}» no va en ${list}.`)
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
          maxHints={MAX_HINTS}
          hintLocked={hintLocked}
          hintDisabled={blocked || hintLocked || hintsLeft <= 0}
          onHint={giveHint}
        />
      )}

      {stages && stageCount > 1 && !completed && !solved && (
        <ol className="puzzle-stages" aria-label="Pasos del puzzle">
          {stages.map((title, index) => (
            <li className={index === stage ? 'is-current' : index < stage ? 'is-done' : ''} aria-current={index === stage ? 'step' : undefined} key={title}>
              <span aria-hidden="true">{index < stage ? <PuzzleIcon name="check" size={14} /> : index + 1}</span>
              {title}
            </li>
          ))}
        </ol>
      )}

      {before}

      <section className="socket-board" aria-label="Tablero">
        {shownZones.map((zone) => {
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
                    <span>{heldPiece ? 'Pulsa para colocar aquí' : zone.holeLabel ?? holeLabel}</span>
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
        <div className="puzzle-check-row">
          <button className="btn btn-primary puzzle-check-button" type="button" disabled={saving || !boardFull} onClick={check}>
            <PuzzleIcon name="check" size={16} /> Comprobar
          </button>
          {!boardFull && (
            <span className="puzzle-missing">{missing === 1 ? 'Falta 1 pieza' : `Faltan ${missing} piezas`}</span>
          )}
        </div>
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
