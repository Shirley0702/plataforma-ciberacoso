import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { LoginPage } from './LoginPage'

const login = vi.hoisted(() => vi.fn())

vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ login }) }))

const renderPage = () => render(<MemoryRouter><LoginPage /></MemoryRouter>)

describe('LoginPage', () => {
  beforeEach(() => login.mockReset())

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

    await user.click(screen.getByRole('button', { name: 'Entrar a mi espacio' }))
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

  it('permite pausar la animación del escudo', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'Pausar animación' }))
    expect(screen.getByRole('button', { name: 'Reanudar animación' })).toBeInTheDocument()
  })
})
