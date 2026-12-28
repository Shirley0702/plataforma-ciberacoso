import { AxiosError, type AxiosResponse } from 'axios'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { ProductFeedbackPage } from './ProductFeedbackPage'

const apiMock = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }))

vi.mock('../../auth/context/AuthContext', () => ({ useAuth: () => ({ user: { has_diagnostic: true } }) }))
vi.mock('../../../shared/api/httpClient', () => ({
  api: apiMock,
  getErrorMessage: () => 'No fue posible completar la solicitud.',
}))

const savedFeedback = {
  id: 1,
  app_version: '1.0.0',
  ease_of_use: 5,
  content_clarity: 5,
  educational_usefulness: 5,
  satisfaction: 5,
  accessibility: 5,
  results_understanding: 5,
  recommendation_relevance: 5,
  open_comment: '',
  informed_consent: true,
  submitted_at: '2026-10-29T12:00:00Z',
  updated_at: '2026-10-29T12:00:00Z',
}

describe('ProductFeedbackPage', () => {
  beforeEach(() => {
    apiMock.get.mockResolvedValue({ data: null })
    apiMock.post.mockResolvedValue({ data: savedFeedback })
  })

  it('es accesible y exige una respuesta completa', async () => {
    const user = userEvent.setup()
    const { container } = render(<MemoryRouter><ProductFeedbackPage /></MemoryRouter>)
    await screen.findByRole('button', { name: 'Guardar evaluación' })

    const accessibility = await axe(container)
    expect(accessibility.violations).toEqual([])

    await user.click(screen.getByRole('button', { name: 'Guardar evaluación' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Responde las siete preguntas')
    expect(apiMock.post).not.toHaveBeenCalled()
  })

  it('guarda las siete métricas y el consentimiento', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><ProductFeedbackPage /></MemoryRouter>)
    await screen.findByRole('button', { name: 'Guardar evaluación' })

    for (const question of [
      '¿Qué tan fácil fue utilizar la plataforma?',
      '¿Qué tan claros fueron los textos y las instrucciones?',
      '¿Qué tan útil fue el contenido para tu aprendizaje?',
      '¿Qué tan satisfactoria fue tu experiencia general?',
      '¿Qué tan fácil fue percibir y operar los controles?',
      '¿Qué tan fácil fue entender tus resultados?',
      '¿Qué tan adecuadas fueron las recomendaciones para ti?',
    ]) {
      await user.click(screen.getByLabelText(`${question}: 5 de 5`))
    }
    await user.click(screen.getByLabelText(/Acepto que estas respuestas/i))
    await user.click(screen.getByRole('button', { name: 'Guardar evaluación' }))

    await waitFor(() => expect(apiMock.post).toHaveBeenCalledWith(
      '/product-validation/feedback/',
      expect.objectContaining({
        ease_of_use: 5,
        content_clarity: 5,
        educational_usefulness: 5,
        satisfaction: 5,
        accessibility: 5,
        results_understanding: 5,
        recommendation_relevance: 5,
        informed_consent: true,
      }),
    ))
    expect(screen.getByRole('status')).toHaveTextContent('Tu evaluación quedó guardada')
    expect(screen.getByRole('heading', { name: '¡Gracias por tu evaluación!' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Editar respuestas' }))
    expect(screen.getByLabelText('¿Qué tan fácil fue utilizar la plataforma?: 5 de 5')).toBeChecked()
  })

  it('muestra el avance y avisa si el comentario tiene datos personales', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><ProductFeedbackPage /></MemoryRouter>)
    await screen.findByRole('button', { name: 'Guardar evaluación' })

    expect(screen.getByRole('img', { name: '0 de 7 preguntas respondidas' })).toBeInTheDocument()
    await user.click(screen.getByLabelText('¿Qué tan fácil fue utilizar la plataforma?: 4 de 5'))
    expect(screen.getByRole('img', { name: '1 de 7 preguntas respondidas' })).toBeInTheDocument()

    await user.type(screen.getByLabelText(/Comentario/), 'escríbeme a ana@mail.com')
    expect(screen.getByText(/Parece que escribiste un correo/)).toBeInTheDocument()
  })

  it('no muestra el formulario antes de completar el curso', async () => {
    apiMock.get.mockRejectedValueOnce(new AxiosError('forbidden', undefined, undefined, undefined, { status: 403, data: {} } as AxiosResponse))

    render(<MemoryRouter><ProductFeedbackPage /></MemoryRouter>)

    expect(await screen.findByRole('heading', { name: 'Primero termina un curso' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Guardar evaluación' })).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ir a mi curso' })).toHaveAttribute('href', '/curso')
  })

  it('permite reintentar cuando falla la conexión', async () => {
    apiMock.get.mockRejectedValueOnce(new Error('offline'))
    const user = userEvent.setup()
    render(<MemoryRouter><ProductFeedbackPage /></MemoryRouter>)

    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar esta página')
    await user.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(await screen.findByRole('button', { name: 'Guardar evaluación' })).toBeInTheDocument()
  })
})
