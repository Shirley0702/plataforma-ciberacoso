interface PuzzlePieceImageProps {
  src: string
  label: string
}

export function PuzzlePieceImage({ src, label }: PuzzlePieceImageProps) {
  return (
    <span
      className="puzzle-piece-image"
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <img className="puzzle-piece-image-artwork" src={src} alt="" aria-hidden="true" />
    </span>
  )
}
