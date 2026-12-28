import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  user: { has_diagnostic: false },
}))

vi.mock('../../../shared/api/httpClient', () => ({
  api: { get: mocks.get, post: vi.fn() },
  getErrorMessage: () => 'Error',
}))
vi.mock('../../auth/context/AuthContext', () => ({
  useAuth: () => ({ user: mocks.user, refreshUser: vi.fn() }),
}))

import { DiagnosticPage } from './DiagnosticPage'

const questions = [1, 2].map((id) => ({
  id,
  text: `Situación ${id}`,
  order: id,
  options: [{ id: id * 10, label: `Opción ${id}`, order: 1 }],
}))

describe('DiagnosticPage', () => {
  beforeEach(() => {
    sessionStorage.clear()
    mocks.get.mockResolvedValue({ data: questions })
  })

  it('lleva el foco a la situación nueva al avanzar', async () => {
    mocks.user = { has_diagnostic: false }
    const user = userEvent.setup()
    render(<MemoryRouter><DiagnosticPage /></MemoryRouter>)

    await user.click(await screen.findByRole('radio', { name: 'Opción 1' }))
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))

    await waitFor(() => expect(screen.getByRole('heading', { name: 'Situación 2' })).toHaveFocus())
  })

  it('avisa antes de repetirla a quien ya tiene ruta', async () => {
    mocks.user = { has_diagnostic: true }
    const user = userEvent.setup()
    render(<MemoryRouter><DiagnosticPage /></MemoryRouter>)

    expect(await screen.findByRole('heading', { name: 'Ya tienes tu ruta' })).toBeVisible()
    expect(screen.queryByRole('radio')).toBeNull()
    expect(screen.getByRole('link', { name: 'Ver mi resultado' })).toHaveAttribute('href', '/evaluacion/resultado')

    await user.click(screen.getByRole('button', { name: 'Repetir evaluación' }))
    expect(screen.getByRole('heading', { name: 'Situación 1' })).toHaveFocus()
  })
})
