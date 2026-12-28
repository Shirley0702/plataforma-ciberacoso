import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

const mocks = vi.hoisted(() => ({ get: vi.fn() }))

vi.mock('../../../shared/api/httpClient', () => ({
  api: { get: mocks.get },
  getErrorMessage: () => 'Sin conexión',
}))

import { ResultPage } from './ResultPage'

const dimension = (key: string, label: string, percentage: number, level: string, level_label: string) => (
  { key, label, percentage, level, level_label }
)

const preparation = {
  percentage: 60,
  level: 'medium',
  level_label: 'Medio',
  dimensions: [
    dimension('warning_signs', 'Señales de alerta', 100, 'high', 'Alto'),
    dimension('privacy', 'Privacidad', 56, 'medium', 'Medio'),
    dimension('help_seeking', 'Búsqueda de ayuda', 22, 'initial', 'Inicial'),
  ],
  recommendations: [
    { key: 'help_seeking', label: 'Búsqueda de ayuda', text: 'Empieza por alguien de confianza.', action: 'resources' },
    { key: 'privacy', label: 'Privacidad', text: 'Activa la verificación.', action: 'course' },
  ],
}

const renderPage = () => render(<MemoryRouter><ResultPage /></MemoryRouter>)

describe('ResultPage', () => {
  beforeEach(() => mocks.get.mockReset())

  it('muestra el nivel, los temas y qué reforzar primero', async () => {
    mocks.get.mockResolvedValue({ data: { id: 1, preparation } })
    const { container } = renderPage()

    expect(await screen.findByRole('heading', { name: 'Nivel medio' })).toBeVisible()
    const levels = within(screen.getByRole('list', { name: 'Nivel en cada tema' }))
    expect(levels.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Señales de alertaAlto',
      'PrivacidadMedio',
      'Búsqueda de ayudaInicial',
    ])
    expect(screen.getByRole('link', { name: 'Ver recursos: Búsqueda de ayuda' })).toHaveAttribute('href', '/recursos')
    expect(screen.getByRole('link', { name: 'Ir a mi curso: Privacidad' })).toHaveAttribute('href', '/curso')
    expect(screen.getByRole('link', { name: 'Ver mi ruta' })).toHaveAttribute('href', '/inicio')
    expect((await axe(container)).violations).toEqual([])
  })

  it('no pide reforzar nada con todo en alto', async () => {
    mocks.get.mockResolvedValue({ data: { id: 1, preparation: { ...preparation, recommendations: [] } } })
    renderPage()
    await screen.findByRole('heading', { name: 'Nivel medio' })
    expect(screen.queryByRole('heading', { name: 'Qué reforzar primero' })).toBeNull()
  })

  it('invita a responder otra vez a quien hizo la evaluación anterior', async () => {
    mocks.get.mockResolvedValue({ data: { id: 1, preparation: null } })
    renderPage()
    expect(await screen.findByRole('link', { name: 'Hacer la evaluación nueva' })).toHaveAttribute('href', '/evaluacion')
  })

  it('invita a empezar a quien no la ha hecho', async () => {
    mocks.get.mockResolvedValue({ data: null })
    renderPage()
    expect(await screen.findByRole('link', { name: 'Empezar la evaluación' })).toBeVisible()
  })

  it('permite reintentar si falla la carga', async () => {
    mocks.get.mockRejectedValueOnce(new Error('red'))
    renderPage()
    expect(await screen.findByRole('button', { name: 'Reintentar' })).toBeVisible()
  })
})
