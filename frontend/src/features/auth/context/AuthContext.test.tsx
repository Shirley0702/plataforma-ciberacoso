import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, type AxiosResponse } from 'axios'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { api, tokenStorage } from '../../../shared/api/httpClient'
import { ProtectedRoute } from '../components/ProtectedRoute'
import { AuthProvider } from './AuthContext'

const renderApp = () => render(
  <MemoryRouter initialEntries={['/inicio']}>
    <AuthProvider>
      <Routes>
        <Route path="/acceso" element={<p>Formulario de acceso</p>} />
        <Route element={<ProtectedRoute />}><Route path="/inicio" element={<p>Tu inicio</p>} /></Route>
      </Routes>
    </AuthProvider>
  </MemoryRouter>,
)

describe('AuthProvider al recuperar la sesión', () => {
  beforeEach(() => tokenStorage.save('acceso', 'renovacion'))
  afterEach(() => {
    tokenStorage.clear()
    vi.restoreAllMocks()
  })

  it('sin conexión conserva la sesión y permite reintentar', async () => {
    vi.spyOn(api, 'get')
      .mockRejectedValueOnce(new AxiosError('Network Error', 'ERR_NETWORK'))
      .mockResolvedValueOnce({ data: { id: 1, full_name: 'Ana Vera' } })
    renderApp()

    await userEvent.click(await screen.findByRole('button', { name: 'Reintentar' }))

    expect(await screen.findByText('Tu inicio')).toBeInTheDocument()
    expect(tokenStorage.access()).toBe('acceso')
  })

  it('si el servidor rechaza la sesión, la cierra y lleva al acceso', async () => {
    const response = { status: 401, data: {} } as AxiosResponse
    vi.spyOn(api, 'get').mockRejectedValueOnce(new AxiosError('No autorizado', 'ERR_BAD_REQUEST', undefined, undefined, response))
    renderApp()

    expect(await screen.findByText('Formulario de acceso')).toBeInTheDocument()
    expect(tokenStorage.access()).toBeNull()
  })
})
