import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { PublicRoute } from './PublicRoute'

const auth = vi.hoisted(() => ({ user: null as { id: number } | null, loading: false }))

vi.mock('../context/AuthContext', () => ({ useAuth: () => auth }))

const renderAt = (state?: unknown) => render(
  <MemoryRouter initialEntries={[{ pathname: '/acceso', state }]}>
    <Routes>
      <Route element={<PublicRoute />}><Route path="/acceso" element={<p>Formulario</p>} /></Route>
      <Route path="/inicio" element={<p>Inicio</p>} />
      <Route path="/recursos" element={<p>Recursos</p>} />
    </Routes>
  </MemoryRouter>,
)

describe('PublicRoute', () => {
  beforeEach(() => { auth.user = null })

  it('muestra el acceso cuando no hay sesión', () => {
    renderAt()
    expect(screen.getByText('Formulario')).toBeInTheDocument()
  })

  it('con sesión abierta lleva al inicio', () => {
    auth.user = { id: 1 }
    renderAt()
    expect(screen.getByText('Inicio')).toBeInTheDocument()
  })

  it('tras iniciar sesión vuelve a la página pedida', () => {
    auth.user = { id: 1 }
    renderAt({ from: { pathname: '/recursos' } })
    expect(screen.getByText('Recursos')).toBeInTheDocument()
  })
})
