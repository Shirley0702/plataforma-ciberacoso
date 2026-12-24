import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, type AxiosResponse } from 'axios'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { RegisterPage } from './RegisterPage'

const register = vi.hoisted(() => vi.fn())
const get = vi.hoisted(() => vi.fn())

vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: null, register }) }))

vi.mock('../../../shared/api/httpClient', async (importOriginal) => ({
  ...await importOriginal<typeof import('../../../shared/api/httpClient')>(),
  api: { get },
}))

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
  await user.type(await screen.findByLabelText('Contraseña'), 'Segura2026!')
  await user.type(screen.getByLabelText('Confirmar contraseña'), 'Segura2026!')
  await user.click(screen.getByRole('checkbox'))
  await user.click(screen.getByRole('button', { name: 'Enviar código' }))
}

describe('RegisterPage', () => {
  beforeEach(() => {
    register.mockReset()
    get.mockReset()
    get.mockResolvedValue({ data: { recognized: true, name: 'Universidad de las Fuerzas Armadas ESPE' } })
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
    expect(await screen.findByLabelText('Contraseña')).toHaveFocus()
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

  it('muestra la universidad del correo y consulta solo el dominio', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.type(screen.getByLabelText('Correo institucional'), 'Ana@espe.edu.ec')
    expect(await screen.findByText('Universidad de las Fuerzas Armadas ESPE')).toBeInTheDocument()
    expect(get).toHaveBeenLastCalledWith('/auth/university/', expect.objectContaining({ params: { domain: 'espe.edu.ec' } }))
  })

  it('no avanza si el dominio no es de una universidad', async () => {
    get.mockResolvedValue({ data: { recognized: false, name: '' } })
    const user = userEvent.setup()
    renderPage()

    await completeFirstStep(user)
    expect(await screen.findByText(/no es de una universidad reconocida/)).toBeInTheDocument()
    expect(screen.getByLabelText('Correo institucional')).toHaveFocus()
    expect(screen.queryByLabelText('Contraseña')).not.toBeInTheDocument()
  })

  it('si no se puede consultar la universidad, deja continuar', async () => {
    get.mockRejectedValue(new Error('sin conexión'))
    const user = userEvent.setup()
    renderPage()

    await completeFirstStep(user)
    expect(await screen.findByLabelText('Contraseña')).toBeInTheDocument()
  })
})
