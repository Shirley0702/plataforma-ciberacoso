import { MemoryRouter } from 'react-router-dom'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { InteractionResponse, LearningItem } from '../types'
import { CoursePage } from './CoursePage'

const mocks = vi.hoisted(() => ({
  useCourse: vi.fn(),
  updateCompletion: vi.fn(),
}))

vi.mock('../../auth/context/AuthContext', () => ({ useAuth: () => ({ user: { full_name: 'Ana Vera' } }) }))
vi.mock('../hooks/useCourse', () => ({ useCourse: mocks.useCourse }))
vi.mock('../components/CourseProgressPanel', () => ({ CourseProgressPanel: () => null }))
vi.mock('../components/CourseSafetyBanner', () => ({ CourseSafetyBanner: () => null }))
vi.mock('../components/CourseAssessment', () => ({ CourseAssessment: () => null }))
vi.mock('../components/LearningActivity', () => ({
  LearningActivity: ({
    lesson,
    onCompletion,
  }: {
    lesson: LearningItem
    onCompletion: (
      lesson: LearningItem,
      completed: boolean,
      response?: InteractionResponse,
    ) => Promise<void>
  }) => (
    <section data-testid="current-activity">
      <span>{lesson.title}</span>
      <button type="button" onClick={() => void onCompletion(lesson, true, {})}>
        Completar actividad actual
      </button>
    </section>
  ),
}))

const firstLesson: LearningItem = {
  id: 1,
  title: 'Primera actividad',
  summary: 'Primera idea',
  content: 'Contenido',
  interaction_type: 'guided',
  duration_minutes: 5,
  interaction_prompt: 'Resuelve la actividad.',
  interaction_config: { cards: [] },
  interaction_response: {},
  completed: false,
}

const secondLesson: LearningItem = {
  ...firstLesson,
  id: 2,
  title: 'Segundo video intermedio',
  interaction_type: 'video',
  completed: true,
}

describe('CoursePage', () => {
  beforeEach(() => {
    mocks.updateCompletion.mockReset()
    mocks.updateCompletion.mockResolvedValue(true)
    mocks.useCourse.mockReturnValue({
      units: [{
        id: 1,
        title: 'Curso de prueba',
        slug: 'acoso-vertical',
        description: 'Descripción',
        order: 1,
        priority: 1,
        duration_minutes: 20,
        lessons: [firstLesson, secondLesson],
        quiz_unlocked: false,
        quiz_questions: [],
        latest_quiz: null,
        certificate: null,
      }],
      error: '',
      interactionResponses: {},
      setInteractionResponse: vi.fn(),
      interactionFeedback: {},
      quizAnswers: {},
      setQuizAnswers: vi.fn(),
      savingLessonId: null,
      submittingUnitId: null,
      updateCompletion: mocks.updateCompletion,
      submitQuiz: vi.fn(),
      downloadCertificate: vi.fn(),
    })
  })

  it('permanece en la actividad completada hasta que el usuario pulse siguiente', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><CoursePage /></MemoryRouter>)

    await user.click(await screen.findByRole('button', { name: 'Completar actividad actual' }))
    await waitFor(() => expect(mocks.updateCompletion).toHaveBeenCalledWith(firstLesson, true, {}))
    expect(screen.getByTestId('current-activity')).toHaveTextContent('Primera actividad')
    expect(screen.getByTestId('current-activity')).not.toHaveTextContent('Segundo video intermedio')
  })

  it('explica en una línea por qué el botón siguiente está bloqueado', async () => {
    render(<MemoryRouter><CoursePage /></MemoryRouter>)

    const next = await screen.findByRole('button', { name: /Completa el puzzle para seguir/ })
    expect(next).toBeDisabled()
    expect(next).not.toHaveTextContent('Módulo 2')
    expect(screen.getByText('Actividad 1 de 1')).toBeInTheDocument()
  })

  it('abre la bienvenida antes del video cuando el curso no tiene avance', async () => {
    const course = mocks.useCourse()
    mocks.useCourse.mockReturnValue({
      ...course,
      units: [{ ...course.units[0], lessons: [firstLesson, { ...secondLesson, completed: false }] }],
    })
    render(
      <MemoryRouter>
        <CoursePage />
      </MemoryRouter>,
    )

    expect(await screen.findByRole('heading', { name: 'Tu recorrido' })).toBeVisible()
    expect(screen.queryByTestId('current-activity')).not.toBeInTheDocument()
    await userEvent.setup().click(screen.getByRole('button', { name: 'Empezar el curso' }))
    expect(screen.getByTestId('current-activity')).toHaveTextContent('Primera actividad')
  })

  it('vuelve a la actividad pendiente al entrar desde el menú', async () => {
    const course = mocks.useCourse()
    mocks.useCourse.mockReturnValue({
      ...course,
      units: [{ ...course.units[0], lessons: [{ ...secondLesson, title: 'Video visto' }, firstLesson] }],
    })
    render(<MemoryRouter><CoursePage /></MemoryRouter>)

    expect(await screen.findByTestId('current-activity')).toHaveTextContent('Primera actividad')
    expect(screen.getByRole('button', { name: 'Anterior' })).toBeEnabled()
  })

  it('al repasar un curso aprobado avanza dentro del curso, no salta al siguiente', async () => {
    const course = mocks.useCourse()
    const certificate = { verification_code: 'C1', download_url: '/c' }
    const lessons = [{ ...secondLesson, title: 'Video visto' }, firstLesson]
    mocks.useCourse.mockReturnValue({
      ...course,
      units: [
        { ...course.units[0], lessons, certificate },
        { ...course.units[0], id: 2, lessons },
      ],
    })
    render(
      <MemoryRouter initialEntries={[{ pathname: '/curso', state: { unitId: 1 } }]}>
        <CoursePage />
      </MemoryRouter>,
    )

    await userEvent.setup().click(await screen.findByRole('button', { name: 'Anterior' }))
    expect(screen.getByTestId('current-activity')).toHaveTextContent('Video visto')
    expect(screen.getByRole('button', { name: 'Siguiente actividad' })).toBeEnabled()
    expect(screen.queryByRole('button', { name: /Ir al curso/ })).not.toBeInTheDocument()
  })

  describe('cuando Inicio pide un curso concreto', () => {
    const openCourse = (unitId: number) => {
      const course = mocks.useCourse()
      const unit = (id: number, certified: boolean) => ({
        ...course.units[0],
        id,
        title: `Curso ${id}`,
        certificate: certified ? { verification_code: `C${id}`, download_url: '/c' } : null,
      })
      mocks.useCourse.mockReturnValue({ ...course, units: [unit(1, true), unit(2, false), unit(3, false)] })
      render(
        <MemoryRouter initialEntries={[{ pathname: '/curso', state: { unitId } }]}>
          <CoursePage />
        </MemoryRouter>,
      )
    }

    it('abre el curso elegido', async () => {
      openCourse(1)
      expect(await screen.findByRole('heading', { level: 1, name: 'Curso 1' })).toBeInTheDocument()
    })

    it('no abre un curso bloqueado', async () => {
      openCourse(3)
      expect(await screen.findByRole('heading', { level: 1, name: 'Curso 2' })).toBeInTheDocument()
    })
  })
})
