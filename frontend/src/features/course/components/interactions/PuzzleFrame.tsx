import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import { bringIntoView } from '../../../../shared/utils/bringIntoView'
import { useKeepFocus } from '../../hooks/useKeepFocus'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { PuzzleStars, starsFor } from './PuzzleScoreboard'

export const MAX_LIVES = 3
/** Una sola pista por puzzle: orienta, pero no resuelve. */
export const MAX_HINTS = 1

/**
 * Estado común de cualquier puzzle: vidas, una pista que se abre tras el primer
 * error, mensajes de motivo y estrellas al terminar. Cada mecánica decide cuándo
 * hay un error o un acierto; este hook solo lleva la cuenta.
 */
export function usePuzzleRun() {
  const [lives, setLives] = useState(MAX_LIVES)
  const [mistakes, setMistakes] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [note, setNote] = useState<string | null>(null)
  const [reasons, setReasons] = useState<string[]>([])
  const [stars, setStars] = useState<number | null>(null)
  const [solved, setSolved] = useState(false)

  const fail = useCallback((message: string, why: Array<string | undefined> = []) => {
    setMistakes((current) => current + 1)
    setLives((current) => Math.max(0, current - 1))
    setNote(message)
    setReasons(Array.from(new Set(why.filter((reason): reason is string => Boolean(reason)))).slice(0, 3))
  }, [])

  const say = useCallback((message: string | null) => {
    setNote(message)
    setReasons([])
  }, [])

  const hint = useCallback((message: string) => {
    setHintsUsed((current) => current + 1)
    setReasons([])
    setNote(`Pista: ${message}`)
  }, [])

  const solve = useCallback((extraMistakes = 0) => {
    setSolved(true)
    setNote(null)
    setReasons([])
    setStars(starsFor(mistakes + extraMistakes, hintsUsed))
  }, [mistakes, hintsUsed])

  const restart = useCallback((message = 'Empiezas de nuevo con 3 vidas.') => {
    setLives(MAX_LIVES)
    setReasons([])
    setNote(message)
  }, [])

  return {
    lives,
    mistakes,
    hintsUsed,
    hintLocked: mistakes === 0,
    hintsLeft: MAX_HINTS - hintsUsed,
    outOfLives: !solved && lives === 0,
    note,
    reasons,
    stars,
    solved,
    fail,
    say,
    hint,
    solve,
    restart,
  }
}

export type PuzzleRun = ReturnType<typeof usePuzzleRun>

interface PuzzleFrameProps {
  variant: string
  guide?: { icon: string, title: string, summary?: string }
  /** El caso con su imagen, en lugar de la guía; sigue a la vista al terminar. */
  situation?: { image: string, text: string }
  run: PuzzleRun
  completed: boolean
  saving: boolean
  feedback?: string
  visual?: CoursePuzzleVisual
  completedLabel: string
  /** Texto del avance, p. ej. «2 de 4 cartas». */
  progress: { done: number, total: number, label: string }
  /** Marcador extra propio de la mecánica (racha, intentos…). */
  extraStat?: ReactNode
  /** Si la mecánica no usa vidas (memorama), se oculta el contador. */
  showLives?: boolean
  /** Tableros altos: el mensaje flota al pie de la pantalla en vez de desplazar la página. */
  floatingNote?: boolean
  onHint?: () => void
  onRestart: () => void
  onSave: () => void
  before?: ReactNode
  children: ReactNode
}

export function PuzzleFrame({
  variant,
  guide,
  situation,
  run,
  completed,
  saving,
  feedback,
  visual,
  completedLabel,
  progress,
  extraStat,
  showLives = true,
  floatingNote = false,
  onHint,
  onRestart,
  onSave,
  before,
  children,
}: PuzzleFrameProps) {
  const finished = completed || run.solved
  const percent = progress.total ? Math.round((progress.done / progress.total) * 100) : 0
  const hintDisabled = saving || run.outOfLives || run.hintsLeft <= 0
  const frame = useKeepFocus<HTMLDivElement>('.puzzle-out-of-checks button, .puzzle-learned')
  const feedbackRef = useRef<HTMLDivElement>(null)

  // El motivo de un error quedaba bajo el borde de la pantalla: se acerca lo justo para leerlo.
  // También al avanzar, porque el tablero crece y vuelve a empujar el mensaje.
  useEffect(() => {
    if (completed || (!run.note && !run.outOfLives && !run.solved)) return
    if (floatingNote && !run.solved) return
    bringIntoView(feedbackRef.current)
  }, [completed, floatingNote, progress.done, run.note, run.reasons, run.outOfLives, run.solved])

  const hearts = (
    <>
      <span className="visually-hidden">{run.lives} de {MAX_LIVES}</span>
      {Array.from({ length: MAX_LIVES }, (_, index) => (
        <span className={index < run.lives ? 'is-left' : ''} aria-hidden="true" key={index}>♥</span>
      ))}
    </>
  )
  // La pista aparece cuando ya se puede usar: tras el primer error.
  const hintButton = onHint && !run.hintLocked && (
    <button className="btn btn-outline-primary puzzle-hint-button" type="button" disabled={hintDisabled} onClick={onHint}>
      <PuzzleIcon name="target" size={16} />
      {run.hintsUsed >= MAX_HINTS ? 'Pista usada' : 'Pedir una pista'}
    </button>
  )

  return (
    <div className={`puzzle-game puzzle-game-${variant}`} ref={frame.ref} onFocusCapture={frame.onFocusCapture} tabIndex={-1}>
      {situation && (
        <div className="puzzle-situation">
          <PuzzlePieceImage src={situation.image} label="" />
          <div>
            <span className="puzzle-situation-label"><PuzzleIcon name="observe" size={17} /> Lo que pasó</span>
            <strong>{situation.text}</strong>
          </div>
          {!finished && (
            <div className="puzzle-situation-end">
              <span className="puzzle-hearts"><span className="visually-hidden">Vidas: </span>{hearts}</span>
              {hintButton}
            </div>
          )}
        </div>
      )}

      {guide && !finished && (
        <div className="puzzle-head">
          <PuzzleGuide icon={guide.icon} title={guide.title} summary={guide.summary} />
          <div className="puzzle-scoreboard">
            {progress.total > 1 && <div className="puzzle-scoreboard-progress">
              <strong>{progress.done} de {progress.total} {progress.label}</strong>
              <span className="puzzle-scoreboard-bar" aria-hidden="true"><span style={{ width: `${percent}%` }} /></span>
            </div>}
            <dl>
              {showLives && (
                <div>
                  <dt>Vidas</dt>
                  <dd className="puzzle-hearts">
                    {hearts}
                  </dd>
                </div>
              )}
              {extraStat}
            </dl>
            {hintButton}
          </div>
        </div>
      )}

      {before}

      {children}

      <div className={`puzzle-feedback ${floatingNote && !finished ? 'is-floating' : ''}`} ref={feedbackRef}>
        {!completed && run.note && (
          <p className={run.reasons.length ? 'matching-feedback' : 'puzzle-live-note'} role="status">{run.note}</p>
        )}
        {!completed && run.reasons.length > 0 && (
          <ul className="puzzle-reasons">
            {run.reasons.map((reason) => <li key={reason}>{reason}</li>)}
          </ul>
        )}

        {run.outOfLives && !completed && (
          <div className="puzzle-out-of-checks" role="status">
            <p>Se acabaron las vidas. Revisa los motivos y vuelve a intentarlo.</p>
            <button className="btn btn-primary" type="button" onClick={onRestart}>Empezar de nuevo</button>
          </div>
        )}

        {finished && (
          <div className="puzzle-learned" role="status" tabIndex={-1}>
            {visual && <PuzzlePieceImage src={visual.closing} label="Ilustración del tema" />}
            <div>
              <strong><PuzzleIcon name="check" size={16} /> {completedLabel}</strong>
              {run.stars !== null && <PuzzleStars stars={run.stars} />}
              {feedback && <p className="activity-feedback">{feedback}</p>}
            </div>
            {!completed && (
              <button className="btn btn-primary puzzle-check-button" type="button" disabled={saving} onClick={onSave}>
                {saving ? 'Guardando…' : 'Guardar'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
