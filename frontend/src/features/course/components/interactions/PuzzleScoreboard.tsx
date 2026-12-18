import { PuzzleIcon } from '../PuzzleIcon'

interface PuzzleScoreboardProps {
  placed: number
  total: number
  mistakes: number
  hintsUsed: number
  hintDisabled: boolean
  onHint: () => void
}

export function PuzzleScoreboard({
  placed,
  total,
  mistakes,
  hintsUsed,
  hintDisabled,
  onHint,
}: PuzzleScoreboardProps) {
  const percent = total ? Math.round((placed / total) * 100) : 0
  return (
    <div className="puzzle-scoreboard">
      <div className="puzzle-scoreboard-progress">
        <strong>{placed} de {total} piezas encajadas</strong>
        <span className="puzzle-scoreboard-bar" aria-hidden="true"><span style={{ width: `${percent}%` }} /></span>
      </div>
      <dl>
        <div><dt>Intentos fallidos</dt><dd>{mistakes}</dd></div>
        <div><dt>Pistas</dt><dd>{hintsUsed}</dd></div>
      </dl>
      <button className="btn btn-outline-primary puzzle-hint-button" type="button" disabled={hintDisabled} onClick={onHint}>
        <PuzzleIcon name="target" size={16} /> Pedir una pista
      </button>
    </div>
  )
}
