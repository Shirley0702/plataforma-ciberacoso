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
