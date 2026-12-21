import { PuzzleIcon } from '../PuzzleIcon'

interface PuzzleScoreboardProps {
  placed: number
  total: number
  checksLeft: number
  maxChecks: number
  hintsUsed: number
  maxHints: number
  /** La pista aún no se abre: primero hay que intentar una comprobación. */
  hintLocked: boolean
  hintDisabled: boolean
  onHint: () => void
}

export function PuzzleScoreboard({
  placed,
  total,
  checksLeft,
  maxChecks,
  hintsUsed,
  maxHints,
  hintLocked,
  hintDisabled,
  onHint,
}: PuzzleScoreboardProps) {
  const percent = total ? Math.round((placed / total) * 100) : 0
  return (
    <div className="puzzle-scoreboard">
      <div className="puzzle-scoreboard-progress">
        <strong>{placed} de {total} piezas correctas</strong>
        <span className="puzzle-scoreboard-bar" aria-hidden="true"><span style={{ width: `${percent}%` }} /></span>
      </div>
      <dl>
        <div>
          <dt>Comprobaciones</dt>
          <dd>
            <span className="visually-hidden">{checksLeft} de {maxChecks}</span>
            {Array.from({ length: maxChecks }, (_, index) => (
              <span className={`puzzle-life ${index < checksLeft ? 'is-left' : ''}`} aria-hidden="true" key={index} />
            ))}
          </dd>
        </div>
        <div><dt>Pistas</dt><dd>{maxHints - hintsUsed}<span className="puzzle-scoreboard-of">/{maxHints}</span></dd></div>
      </dl>
      <button className="btn btn-outline-primary puzzle-hint-button" type="button" disabled={hintDisabled} onClick={onHint}>
        <PuzzleIcon name="target" size={16} />
        {hintsUsed >= maxHints ? 'Pista usada' : hintLocked ? 'Pista tras comprobar' : 'Pedir una pista'}
      </button>
    </div>
  )
}

export function PuzzleStars({ stars }: { stars: number }) {
  return (
    <span className="puzzle-stars" role="img" aria-label={`${stars} de 3 estrellas`}>
      {[0, 1, 2].map((index) => (
        <span className={index < stars ? 'is-earned' : ''} aria-hidden="true" key={index}>★</span>
      ))}
    </span>
  )
}

/** 3 estrellas sin errores ni pistas; cada comprobación fallida o pista resta una (mínimo 1). */
export function starsFor(failedChecks: number, hintsUsed: number) {
  return Math.max(1, 3 - failedChecks - hintsUsed)
}
