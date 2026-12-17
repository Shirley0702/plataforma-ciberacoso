import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'

interface PuzzlePieceImageProps {
  visual: CoursePuzzleVisual
  pieceIndex: number
  label: string
}

export function PuzzlePieceImage({
  visual,
  pieceIndex,
  label,
}: PuzzlePieceImageProps) {
  const quadrant = pieceIndex % 4

  return (
    <span
      className={`puzzle-piece-image puzzle-piece-image-${quadrant}`}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <img
        className="puzzle-piece-image-artwork"
        src={visual.src}
        alt=""
        aria-hidden="true"
      />
    </span>
  )
}
