import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PuzzlePieceImage } from './PuzzlePieceImage'

const visual = {
  src: '/assets/course-videos/narrative/atlases/autoridad-limites-narrativo/act-01.png',
  videoCue: 'Pista educativa.',
}

describe('PuzzlePieceImage', () => {
  it('convierte el atlas en piezas ilustradas accesibles dentro del puzzle', () => {
    const { container } = render(
      <>
        <PuzzlePieceImage visual={visual} pieceIndex={0} label="Primera escena" />
        <PuzzlePieceImage visual={visual} pieceIndex={3} label="Cuarta escena" />
      </>,
    )

    expect(screen.getByRole('img', { name: 'Primera escena' }))
      .toHaveClass('puzzle-piece-image-0')
    expect(screen.getByRole('img', { name: 'Cuarta escena' }))
      .toHaveClass('puzzle-piece-image-3')
    expect(container.querySelectorAll('img')).toHaveLength(2)
    expect(container.querySelectorAll('img')[0]).toHaveAttribute('src', visual.src)
  })
})
