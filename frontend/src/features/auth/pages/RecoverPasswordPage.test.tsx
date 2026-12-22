import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, type AxiosResponse } from 'axios'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { RecoverPasswordPage } from './RecoverPasswordPage'

const post = vi.hoisted(() => vi.fn())
vi.mock('../../../shared/api/httpClient', async (importOriginal) => ({
  ...await importOriginal<typeof import('../../../shared/api/httpClient')>(),
  api: { post },
}))
const PASSWORD = 'Otra-Clave-7315!'

function LoginProbe() {
  return <p>Acceso de {(useLocation().state as { recoveredEmail: string }).recoveredEmail}</p>
}

const renderPage = () => render(
  <MemoryRouter initialEntries={['/recuperar-contrasena']}>
    <Routes>
      <Route path="/recuperar-contrasena" element={<RecoverPasswordPage />} />
      <Route path="/acceso" element={<LoginProbe />} />
    </Routes>
  </MemoryRouter>,
)

async function requestCode(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Correo institucional'), 'Ana@espe.edu.ec')
  await user.click(screen.getByRole('button', { name: 'Enviar código' }))
  await screen.findByRole('heading', { name: 'Revisa tu correo' })
}

describe('RecoverPasswordPage', () => {
  beforeEach(() => {
    post.mockReset()
    post.mockResolvedValue({ data: {} })
  })

  it('pide un correo válido antes de enviar el código', async () => {
    const user = userEvent.setup()
    renderPage()
    await user.click(screen.getByRole('button', { name: 'Enviar código' }))
    expect(screen.getByLabelText('Correo institucional')).toHaveFocus()
    expect(post).not.toHaveBeenCalled()
  })

  it('cambia la contraseña y vuelve al acceso con el correo', async () => {
    const user = userEvent.setup()
    const { container } = renderPage()
    await requestCode(user)
    expect((await axe(container)).violations).toEqual([])

    await user.type(screen.getByLabelText('Código'), '042381')
    await user.type(screen.getByLabelText('Contraseña nueva'), PASSWORD)
    await user.type(screen.getByLabelText('Confirmar contraseña'), PASSWORD)
    await user.click(screen.getByRole('button', { name: 'Cambiar contraseña' }))

    expect(await screen.findByText('Acceso de ana@espe.edu.ec')).toBeInTheDocument()
    expect(post).toHaveBeenLastCalledWith('/auth/password/reset/', {
      email: 'ana@espe.edu.ec', code: '042381', new_password: PASSWORD, confirm_password: PASSWORD,
    })
  })

  it('muestra junto al código el rechazo del servidor', async () => {
    const user = userEvent.setup()
    renderPage()
    await requestCode(user)
    post.mockRejectedValueOnce(new AxiosError('bad', undefined, undefined, undefined, {
      status: 400, data: { code: ['El código no es válido o ya venció.'] },
    } as AxiosResponse))

    await user.type(screen.getByLabelText('Código'), '111111')
    await user.type(screen.getByLabelText('Contraseña nueva'), PASSWORD)
    await user.type(screen.getByLabelText('Confirmar contraseña'), PASSWORD)
    await user.click(screen.getByRole('button', { name: 'Cambiar contraseña' }))

    expect(await screen.findByText('El código no es válido o ya venció.')).toBeInTheDocument()
    expect(screen.getByLabelText('Código')).toHaveFocus()
  })
})
