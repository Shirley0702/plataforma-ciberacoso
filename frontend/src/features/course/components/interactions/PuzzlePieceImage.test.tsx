import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PuzzlePieceImage } from './PuzzlePieceImage'

const src = '/assets/course-videos/narrative/pieces/autoridad/guided-1.webp'

describe('PuzzlePieceImage', () => {
  it('describe la imagen cuando aporta información', () => {
    const { container } = render(<PuzzlePieceImage src={src} label="Primera escena" />)

    expect(screen.getByRole('img', { name: 'Primera escena' })).toBeVisible()
    expect(container.querySelector('img')).toHaveAttribute('src', src)
  })

  it('la oculta a los lectores de pantalla cuando el texto ya la explica', () => {
    render(<PuzzlePieceImage src={src} label="" />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })
})
