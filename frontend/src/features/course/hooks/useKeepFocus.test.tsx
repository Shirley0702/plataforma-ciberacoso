import { useState } from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useKeepFocus } from './useKeepFocus'

function Board() {
  const keep = useKeepFocus<HTMLDivElement>('.siguiente')
  const [used, setUsed] = useState(false)
  const [finished, setFinished] = useState(false)
  return (
    <div ref={keep.ref} onFocusCapture={keep.onFocusCapture} tabIndex={-1}>
      <ul>
        <li>
          <button type="button" disabled={used} onClick={() => setUsed(true)}>Subir</button>
          <button type="button" onClick={() => setFinished(true)}>Bajar</button>
        </li>
      </ul>
      {finished ? <button className="siguiente" type="button">Empezar de nuevo</button> : null}
    </div>
  )
}

describe('useKeepFocus', () => {
  it('pasa el foco al control vecino cuando el usado se desactiva', async () => {
    const user = userEvent.setup()
    render(<Board />)

    await user.click(screen.getByRole('button', { name: 'Subir' }))
    await waitFor(() => expect(screen.getByRole('button', { name: 'Bajar' })).toHaveFocus())

    // Un control que sigue activo conserva el foco aunque el tablero cambie.
    await user.click(screen.getByRole('button', { name: 'Bajar' }))
    await screen.findByRole('button', { name: 'Empezar de nuevo' })
    expect(screen.getByRole('button', { name: 'Bajar' })).toHaveFocus()
  })
})
