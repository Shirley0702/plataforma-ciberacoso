import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, type AxiosResponse } from 'axios'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { LoginPage } from './LoginPage'
import { VerifyEmailPage } from './VerifyEmailPage'

const login = vi.hoisted(() => vi.fn())

vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ login }) }))

const renderPage = () => render(<MemoryRouter><LoginPage /></MemoryRouter>)

describe('LoginPage', () => {
  beforeEach(() => {
    login.mockReset()
    sessionStorage.clear()
  })

  it('avisa el error al salir del campo y lo retira al corregirlo', async () => {
    const user = userEvent.setup()
    renderPage()
    const identifier = screen.getByLabelText('Correo institucional')

    await user.type(identifier, 'ana@')
    expect(screen.queryByText('Ingresa un correo institucional válido.')).not.toBeInTheDocument()
    await user.tab()
    expect(screen.getByText('Ingresa un correo institucional válido.')).toBeInTheDocument()

    await user.type(identifier, 'espe.edu.ec')
    expect(identifier).toHaveAttribute('aria-invalid', 'false')
  })

  it('al enviar vacío enfoca el primer campo con error y no llama al servidor', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
    expect(screen.getByLabelText('Correo institucional')).toHaveFocus()
    expect(screen.getByText('La contraseña es obligatoria.')).toBeInTheDocument()
    expect(login).not.toHaveBeenCalled()
  })

  it('sigue aceptando la cuenta demo', async () => {
    const user = userEvent.setup()
    login.mockResolvedValue(undefined)
    renderPage()

    await user.type(screen.getByLabelText('Correo institucional'), 'Demo')
    await user.type(screen.getByLabelText('Contraseña'), 'clave-de-prueba{Enter}')
    expect(login).toHaveBeenCalledWith('demo', 'clave-de-prueba')
  })

  it('lleva a escribir el código a quien dejó el registro a medias', async () => {
    const user = userEvent.setup()
    login.mockRejectedValue(new AxiosError('401', undefined, undefined, undefined, {
      status: 401,
      data: { detail: 'Tu cuenta aún no está activa.', code: 'email_not_verified' },
    } as AxiosResponse))
    render(
      <MemoryRouter initialEntries={['/acceso']}>
        <Routes>
          <Route path="/acceso" element={<LoginPage />} />
          <Route path="/verificar-correo" element={<VerifyEmailPage />} />
        </Routes>
      </MemoryRouter>,
    )

    await user.type(screen.getByLabelText('Correo institucional'), 'ana@espe.edu.ec')
    await user.type(screen.getByLabelText('Contraseña'), 'clave-de-prueba{Enter}')
    expect(await screen.findByText(/Falta activar tu cuenta/)).toHaveTextContent('ana@espe.edu.ec')
    expect(screen.getByRole('button', { name: 'Enviar un código nuevo' })).toBeEnabled()
  })

  it('permite pausar la animación del escudo', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'Pausar animación' }))
    expect(screen.getByRole('button', { name: 'Reanudar animación' })).toBeInTheDocument()
  })
})
