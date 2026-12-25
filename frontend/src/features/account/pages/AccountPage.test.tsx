import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { AccountPage } from './AccountPage'

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  patch: vi.fn(),
  post: vi.fn(),
  save: vi.fn(),
  refreshUser: vi.fn(),
  user: {
    full_name: 'Ana Torres',
    email: 'ana@espe.edu.ec',
    birth_date: '2003-05-04',
    university: 'ESPE',
    university_from_email: true,
    has_diagnostic: true,
  },
}))

vi.mock('../../../shared/api/httpClient', () => ({
  api: { get: mocks.get, patch: mocks.patch, post: mocks.post },
  getErrorMessage: () => 'Sin conexión',
  tokenStorage: { save: mocks.save },
}))
vi.mock('../../auth/context/AuthContext', () => ({
  useAuth: () => ({ user: mocks.user, refreshUser: mocks.refreshUser }),
}))

const certificate = {
  verification_code: 'ABC',
  course_title: 'Convivencia y Presión entre Pares',
  issued_at: '2026-12-20T15:00:00Z',
  download_url: '/courses/certificates/ABC/download/',
  poster_url: '/portada.jpg',
}

function renderAccount(certificates = [certificate], hasPendingCourse = true) {
  mocks.get.mockResolvedValue({ data: { certificates, has_pending_course: hasPendingCourse } })
  return render(<MemoryRouter><AccountPage /></MemoryRouter>)
}

describe('AccountPage', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    mocks.user.has_diagnostic = true
  })

  it('muestra los datos y los certificados sin fallos de accesibilidad', async () => {
    const { container } = renderAccount()

    expect(await screen.findByText('Convivencia y Presión entre Pares')).toBeVisible()
    expect(screen.getByText('1 obtenido')).toBeVisible()
    expect(screen.getByText('Tu próximo certificado')).toBeVisible()
    expect(screen.getByText('04/05/2003')).toBeVisible()
    expect((await axe(container)).violations).toEqual([])
  })

  it('no promete otro certificado cuando la ruta está completa', async () => {
    renderAccount([certificate], false)

    await screen.findByText('1 obtenido')
    expect(screen.queryByText('Tu próximo certificado')).not.toBeInTheDocument()
  })

  it('lleva a la evaluación o al curso si aún no hay certificados', async () => {
    mocks.user.has_diagnostic = false
    const { unmount } = renderAccount([], false)
    expect(await screen.findByRole('link', { name: 'Ir a la evaluación' })).toHaveAttribute('href', '/evaluacion')
    unmount()

    mocks.user.has_diagnostic = true
    renderAccount([])
    expect(await screen.findByRole('link', { name: 'Ir al curso' })).toHaveAttribute('href', '/curso')
  })

  it('permite reintentar si los certificados no cargan', async () => {
    const user = userEvent.setup()
    mocks.get.mockRejectedValueOnce(new Error())
    render(<MemoryRouter><AccountPage /></MemoryRouter>)

    await screen.findByText('Sin conexión')
    mocks.get.mockResolvedValue({ data: { certificates: [certificate], has_pending_course: false } })
    await user.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(await screen.findByText('1 obtenido')).toBeVisible()
  })

  it('edita los datos en su lugar y devuelve el foco al terminar', async () => {
    const user = userEvent.setup()
    renderAccount()

    await user.click(screen.getByRole('button', { name: 'Editar mis datos' }))
    const name = screen.getByLabelText('Nombre completo')
    expect(name).toHaveFocus()
    expect(screen.queryByLabelText('Universidad')).not.toBeInTheDocument()

    await user.clear(name)
    await user.type(name, 'Ana')
    await user.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(screen.getByRole('alert')).toHaveTextContent('un nombre y un apellido')

    await user.type(name, ' Ruiz')
    await user.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(await screen.findByText('Datos guardados')).toBeVisible()
    expect(mocks.patch).toHaveBeenCalledWith('/users/profile/', {
      full_name: 'Ana Ruiz', birth_date: '2003-05-04', university: 'ESPE',
    })
    expect(screen.getByRole('button', { name: 'Editar mis datos' })).toHaveFocus()
  })

  it('cambia la contraseña y vuelve a los certificados', async () => {
    const user = userEvent.setup()
    mocks.post.mockResolvedValue({ data: { detail: 'Contraseña actualizada.', access: 'a', refresh: 'r' } })
    renderAccount()

    await user.click(screen.getByRole('button', { name: 'Cambiar contraseña' }))
    expect(screen.getByRole('heading', { name: 'Cambiar contraseña' })).toHaveFocus()
    await user.type(screen.getByLabelText('Contraseña actual'), 'Anterior-2026')
    await user.type(screen.getByLabelText('Nueva contraseña'), 'Segura-2026!')
    await user.type(screen.getByLabelText('Repite la nueva'), 'Segura-2026')
    await user.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(screen.getByRole('alert')).toHaveTextContent('no coinciden')
    expect(mocks.post).not.toHaveBeenCalled()

    await user.type(screen.getByLabelText('Repite la nueva'), '!')
    await user.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(await screen.findByText('Contraseña actualizada.')).toBeVisible()
    expect(mocks.save).toHaveBeenCalledWith('a', 'r')
    await waitFor(() => expect(screen.getByRole('button', { name: 'Cambiar contraseña' })).toHaveFocus())
    expect(screen.getByRole('heading', { name: 'Tus certificados' })).toBeVisible()
  })
})
