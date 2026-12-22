import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { verificationStorage } from '../verificationStorage'
import { VerifyEmailPage } from './VerifyEmailPage'

const verifyEmail = vi.hoisted(() => vi.fn())

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: null, verifyEmail, resendVerification: vi.fn() }),
}))

describe('VerifyEmailPage', () => {
  beforeEach(() => {
    verifyEmail.mockReset()
    verificationStorage.save('ana@espe.edu.ec')
    render(
      <MemoryRouter initialEntries={['/verificar-correo']}>
        <Routes>
          <Route path="/verificar-correo" element={<VerifyEmailPage />} />
          <Route path="/inicio" element={<p>Inicio</p>} />
        </Routes>
      </MemoryRouter>,
    )
  })

  it('exige los seis dígitos e impide pedir otro código antes de tiempo', async () => {
    const user = userEvent.setup()
    await user.type(screen.getByLabelText('Código de verificación'), '12a3')
    await user.click(screen.getByRole('button', { name: 'Activar cuenta' }))

    expect(screen.getByLabelText('Código de verificación')).toHaveValue('123')
    expect(screen.getByRole('alert')).toHaveTextContent('6 dígitos')
    expect(verifyEmail).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: /Pedir otro código/ })).toBeDisabled()
  })

  it('confirma la activación antes de entrar', async () => {
    verifyEmail.mockResolvedValue(undefined)
    const user = userEvent.setup()
    await user.type(screen.getByLabelText('Código de verificación'), '482150')
    await user.click(screen.getByRole('button', { name: 'Activar cuenta' }))

    expect(await screen.findByText('¡Tu cuenta está activa!')).toBeInTheDocument()
    expect(await screen.findByText('Inicio', undefined, { timeout: 3000 })).toBeInTheDocument()
    expect(verificationStorage.get()).toBe('')
  })
})
