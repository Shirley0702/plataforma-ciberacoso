import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, type AxiosResponse } from 'axios'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { RegisterPage } from './RegisterPage'

const register = vi.hoisted(() => vi.fn())

vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: null, register }) }))

const renderPage = () => render(
  <MemoryRouter initialEntries={['/registro']}>
    <Routes>
      <Route path="/registro" element={<RegisterPage />} />
      <Route path="/verificar-correo" element={<p>Paso del código</p>} />
    </Routes>
  </MemoryRouter>,
)
const placedPieces = () => document.querySelectorAll('.shield-tile.is-placed').length

async function completeFirstStep(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Nombre completo'), 'Ana Torres')
  await user.type(screen.getByLabelText('Fecha de nacimiento'), '2003-05-14')
  await user.type(screen.getByLabelText('Correo institucional'), 'Ana@espe.edu.ec')
  await user.click(screen.getByRole('button', { name: 'Continuar' }))
}

async function completeSecondStep(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Contraseña'), 'Segura2026!')
  await user.type(screen.getByLabelText('Confirmar contraseña'), 'Segura2026!')
  await user.click(screen.getByRole('checkbox'))
  await user.click(screen.getByRole('button', { name: 'Enviar código' }))
}

describe('RegisterPage', () => {
  beforeEach(() => {
    register.mockReset()
    sessionStorage.clear()
  })

  it('no avanza con datos incompletos y enfoca el primer error', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'Continuar' }))
    expect(screen.getByLabelText('Nombre completo')).toHaveFocus()
    expect(screen.getByLabelText('Nombre completo')).toHaveAttribute('aria-invalid', 'true')
    expect(placedPieces()).toBe(0)
  })

  it('coloca una pieza por dato correcto y conserva lo escrito al volver atrás', async () => {
    const user = userEvent.setup()
    renderPage()

    await completeFirstStep(user)
    expect(screen.getByLabelText('Contraseña')).toHaveFocus()
    expect(placedPieces()).toBe(3)

    await user.click(screen.getByRole('button', { name: 'Atrás' }))
    expect(screen.getByLabelText('Nombre completo')).toHaveValue('Ana Torres')
  })

  it('envía el registro completo y pasa al código', async () => {
    register.mockResolvedValue('ana@espe.edu.ec')
    const user = userEvent.setup()
    renderPage()

    await completeFirstStep(user)
    await completeSecondStep(user)
    expect(await screen.findByText('Paso del código')).toBeInTheDocument()
    expect(register).toHaveBeenCalledWith(expect.objectContaining({ email: 'ana@espe.edu.ec', accepted_terms: true }))
  })

  it('si el servidor rechaza el correo, vuelve a ese campo con el motivo', async () => {
    register.mockRejectedValue(new AxiosError('400', undefined, undefined, undefined, {
      status: 400,
      data: { email: ['Este correo ya está registrado.'] },
    } as AxiosResponse))
    const user = userEvent.setup()
    renderPage()

    await completeFirstStep(user)
    await completeSecondStep(user)
    expect(await screen.findByText('Este correo ya está registrado.')).toBeInTheDocument()
    expect(screen.getByLabelText('Correo institucional')).toHaveFocus()
    expect(placedPieces()).toBe(5)
  })
})
