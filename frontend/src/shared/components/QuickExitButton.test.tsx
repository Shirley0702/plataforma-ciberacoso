import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'

import { tokenStorage } from '../api/httpClient'
import { QuickExitButton } from './QuickExitButton'

describe('QuickExitButton', () => {
  beforeEach(() => tokenStorage.clear())

  it('vuelve al Inicio de la plataforma sin cerrar la sesión', async () => {
    tokenStorage.save('acceso', 'renovacion')
    render(
      <MemoryRouter initialEntries={['/curso']}>
        <Routes>
          <Route path="/curso" element={<QuickExitButton />} />
          <Route path="/inicio" element={<h1>Inicio</h1>} />
        </Routes>
      </MemoryRouter>,
    )

    await userEvent.setup().click(screen.getByRole('button', { name: 'Salir rápido' }))

    expect(screen.getByRole('heading', { name: 'Inicio' })).toBeInTheDocument()
    expect(tokenStorage.access()).toBe('acceso')
  })
})
