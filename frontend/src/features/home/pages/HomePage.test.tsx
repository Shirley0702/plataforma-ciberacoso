import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import type { CourseUnit, LearningItem } from '../../course/types'
import { HomePage } from './HomePage'

const mocks = vi.hoisted(() => ({ get: vi.fn() }))

vi.mock('../../../shared/api/httpClient', () => ({
  api: { get: mocks.get },
  getErrorMessage: () => 'Sin conexión',
}))
vi.mock('../../auth/context/AuthContext', () => ({
  useAuth: () => ({ user: { full_name: 'Ana Torres', birth_date: null } }),
}))

const lesson = (id: number, completed: boolean): LearningItem => ({
  id,
  title: `Actividad ${id}`,
  summary: '',
  content: '',
  interaction_type: 'practice',
  duration_minutes: 7,
  interaction_prompt: '',
  interaction_config: {},
  interaction_response: {},
  completed,
})

const unit = (id: number, completed: boolean[], certified = false): CourseUnit => ({
  id,
  title: `Curso ${id}`,
  slug: 'acoso-horizontal',
  description: '',
  order: id,
  priority: id,
  duration_minutes: 30,
  lessons: completed.map((done, index) => lesson(id * 10 + index, done)),
  quiz_unlocked: false,
  quiz_questions: [],
  latest_quiz: null,
  certificate: certified ? { verification_code: 'X', download_url: '/c' } : null,
})

const diagnostic = {
  dimension_profile: [
    { unit_id: 2, title: 'Convivencia', slug: 'acoso-horizontal', score: 4, maximum: 10, percentage: 40, priority: 2 },
    { unit_id: 4, title: 'Diversidad', slug: 'acoso-vulnerabilidad', score: 1, maximum: 10, percentage: 10, priority: null },
    { unit_id: 1, title: 'Autoridad', slug: 'acoso-vertical', score: 8, maximum: 10, percentage: 80, priority: 1 },
  ],
}

function renderHome(units: CourseUnit[] | null) {
  mocks.get.mockImplementation((url: string) => Promise.resolve({
    data: url === '/courses/units/' ? units : { diagnostic: units ? diagnostic : null },
  }))
  return render(<MemoryRouter><HomePage /></MemoryRouter>)
}

describe('HomePage', () => {
  beforeEach(() => mocks.get.mockReset())

  it('ofrece una sola acción principal y enlaza solo los cursos abiertos', async () => {
    const { container } = renderHome([unit(1, [true], true), unit(2, [true, false]), unit(3, [false])])

    expect(await screen.findByRole('heading', { level: 1, name: 'Hola, Ana' })).toBeVisible()
    expect(screen.getByRole('heading', { level: 2, name: 'Actividad 21' })).toBeVisible()
    expect(screen.getAllByRole('link', { name: 'Continuar' })).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'Peligro: 9-1-1' })).toHaveAttribute('href', 'tel:911')

    const focus = within(screen.getByRole('region', { name: 'Dónde enfocarte' }))
    expect(focus.getAllByRole('progressbar').map((bar) => bar.getAttribute('aria-label'))).toEqual([
      'Autoridad: Prioridad 1',
      'Convivencia: Prioridad 2',
    ])
    expect(screen.queryByText('Diversidad')).toBeNull()
    expect(focus.getByRole('link', { name: 'Repetir evaluación' })).toHaveAttribute('href', '/evaluacion')

    const module = within(screen.getByRole('region', { name: 'Módulo 1' }))
    expect(module.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Actividad 20. Completada',
      'Actividad 21. Sigue ahora',
    ])

    const courses = within(screen.getByRole('region', { name: 'Tus cursos' }))
    expect(courses.getAllByRole('link').map((link) => link.textContent)).toEqual([
      'Curso 1Certificado listo',
      'Curso 21 de 2',
    ])
    expect(courses.getByText('Después del curso 2')).toBeVisible()
    expect((await axe(container)).violations).toEqual([])
  })

  it('invita a la evaluación sin adelantar ningún curso', async () => {
    const { container } = renderHome(null)

    expect(await screen.findByRole('link', { name: 'Empezar la evaluación' })).toHaveAttribute('href', '/evaluacion')
    expect(screen.getByRole('heading', { name: 'Descubre tu ruta' })).toBeVisible()
    expect(container).not.toHaveTextContent(/curso/i)
    expect(container.querySelector('a[href="/curso"]')).toBeNull()
    expect(mocks.get).toHaveBeenCalledTimes(1)
    expect((await axe(container)).violations).toEqual([])
  })

  it('usa Empezar cuando el curso no tiene avance', async () => {
    renderHome([unit(1, [false])])
    expect(await screen.findByRole('link', { name: 'Empezar' })).toBeVisible()
  })

  it('celebra la ruta completa', async () => {
    renderHome([unit(1, [true], true)])
    expect(await screen.findByRole('heading', { name: '¡Ruta completa!' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Evaluar la plataforma' })).toHaveAttribute('href', '/evaluar-plataforma')
  })

  it('permite reintentar si no se pueden cargar los cursos', async () => {
    mocks.get
      .mockResolvedValueOnce({ data: { diagnostic: {} } })
      .mockRejectedValueOnce(new Error('red'))
    render(<MemoryRouter><HomePage /></MemoryRouter>)
    const retry = await screen.findByRole('button', { name: /reintentar/i })

    mocks.get.mockImplementation((url: string) => Promise.resolve({
      data: url === '/courses/units/' ? [unit(1, [true, false])] : { diagnostic: {} },
    }))
    await userEvent.setup().click(retry)
    expect(await screen.findByRole('link', { name: 'Continuar' })).toBeVisible()
  })
})
