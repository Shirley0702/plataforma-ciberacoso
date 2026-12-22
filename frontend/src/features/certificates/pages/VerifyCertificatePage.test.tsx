import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, type AxiosResponse } from 'axios'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { VerifyCertificatePage } from './VerifyCertificatePage'

vi.mock('../../auth/context/AuthContext', () => ({ useAuth: () => ({ user: null }) }))
const get = vi.hoisted(() => vi.fn())
vi.mock('../../../shared/api/httpClient', async (importOriginal) => ({
  ...await importOriginal<typeof import('../../../shared/api/httpClient')>(),
  api: { get },
}))

const renderAt = (path: string) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes><Route path="/verificar-certificado/:code?" element={<VerifyCertificatePage />} /></Routes>
  </MemoryRouter>,
)

describe('VerifyCertificatePage', () => {
  beforeEach(() => { get.mockReset() })

  it('al abrir el QR confirma a quién pertenece el certificado', async () => {
    get.mockResolvedValue({
      data: { verification_code: 'ABC123', student: 'Ana Vera', course_title: 'Curso uno', issued_at: '2026-12-22T15:00:00Z' },
    })
    const { container } = renderAt('/verificar-certificado/ABC123')

    expect(await screen.findByRole('heading', { name: 'Certificado auténtico' })).toBeInTheDocument()
    expect(screen.getByText('Ana Vera')).toBeInTheDocument()
    expect(get).toHaveBeenCalledWith('/courses/certificates/verify/ABC123/')
    expect((await axe(container)).violations).toEqual([])
  })

  it('avisa cuando el código escrito no existe', async () => {
    const user = userEvent.setup()
    get.mockRejectedValue(new AxiosError('missing', undefined, undefined, undefined, { status: 404, data: {} } as AxiosResponse))
    renderAt('/verificar-certificado')
    expect(get).not.toHaveBeenCalled()

    await user.type(screen.getByLabelText('Código del certificado'), 'zzz9')
    await user.click(screen.getByRole('button', { name: 'Verificar' }))
    expect(await screen.findByText('No existe un certificado con ese código.')).toBeInTheDocument()
    expect(get).toHaveBeenCalledWith('/courses/certificates/verify/ZZZ9/')
  })
})
