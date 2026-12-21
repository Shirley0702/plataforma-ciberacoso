import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { CourseUnit, LearningItem } from '../types'
import { CourseProgressPanel } from './CourseProgressPanel'

const video: LearningItem = {
  id: 1,
  title: 'Video de apertura',
  summary: 'Resumen',
  content: 'Contenido',
  interaction_type: 'video',
  duration_minutes: 8,
  interaction_prompt: 'Mira el video',
  interaction_config: { video_url: '/video.mp4' },
  interaction_response: {},
  completed: true,
}

const activity: LearningItem = {
  ...video,
  id: 2,
  title: 'Reconocer una señal',
  interaction_type: 'guided',
  duration_minutes: 6,
  interaction_prompt: 'Descubre las pistas',
  interaction_config: { cards: [] },
  interaction_response: {},
  completed: true,
}

const unit: CourseUnit = {
  id: 1,
  title: 'Bienestar digital',
  slug: 'acoso-tecnologico',
  description: 'Descripción',
  order: 1,
  priority: 1,
  duration_minutes: 30,
  lessons: [video, activity],
  quiz_unlocked: true,
  quiz_questions: [],
  latest_quiz: null,
  certificate: null,
}

describe('panel lateral de progreso', () => {
  it('muestra el anillo de avance, los cursos y el módulo actual abierto', () => {
    render(
      <CourseProgressPanel
        units={[unit]}
        activeUnitIndex={0}
        lessons={[video, activity]}
        activeStep={1}
        progressPercentage={42}
        onSelectUnit={vi.fn()}
        onSelectStep={vi.fn()}
      />,
    )

    expect(screen.getByRole('complementary', { name: 'Panel de progreso del curso' })).toBeVisible()
    expect(screen.getByRole('progressbar')).toHaveValue(42)
    const unitButton = screen.getByRole('button', { name: /Curso 1.*Bienestar digital.*Disponible/ })
    const aboutButton = screen.getByRole('button', { name: /Bienvenida al curso.*Recorrido/ })
    const activityButton = screen.getByRole('button', { name: /Actividad 1 Reconocer una señal.*completada/ })
    expect(unitButton).toBeVisible()
    expect(aboutButton).toBeVisible()
    expect(activityButton).toBeVisible()
    expect(aboutButton.compareDocumentPosition(unitButton) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(unitButton.compareDocumentPosition(activityButton) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByText('Curso 1 de 1 · 2 de 2')).toBeVisible()
    expect(screen.getByRole('button', { name: /Módulo 1 · Video de apertura/ })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.queryByText('Avance del curso')).not.toBeInTheDocument()
  })
})

describe('módulos plegables', () => {
  const pending: LearningItem = { ...activity, id: 3, title: 'Elegir el siguiente paso', interaction_type: 'decision', completed: false }
  const locked: LearningItem = { ...activity, id: 4, title: 'Ensayar un límite', interaction_type: 'practice', completed: false }
  const secondVideo: LearningItem = { ...video, id: 5, title: 'Acompañar sin exponer', completed: false }

  it('resalta la siguiente actividad con su tipo, bloquea las siguientes y pliega los otros módulos', async () => {
    const user = userEvent.setup()
    const onSelectStep = vi.fn()
    const lessons = [video, activity, pending, locked, secondVideo]
    render(
      <CourseProgressPanel
        units={[{ ...unit, lessons, quiz_unlocked: false }]}
        activeUnitIndex={0}
        lessons={lessons}
        activeStep={0}
        progressPercentage={40}
        onSelectUnit={vi.fn()}
        onSelectStep={onSelectStep}
      />,
    )

    expect(screen.getByText('Decisiones · 6 min')).toBeVisible()
    expect(screen.getByText('Continuar')).toBeVisible()
    expect(screen.getByRole('button', { name: /Actividad 3 Ensayar un límite.*bloqueada/ })).toBeDisabled()
    expect(screen.getByRole('button', { name: /Evaluación final/ })).toBeDisabled()
    const secondModule = screen.getByRole('button', { name: /Módulo 2 · Acompañar sin exponer/ })
    expect(secondModule).toHaveAttribute('aria-expanded', 'false')
    await user.click(secondModule)
    expect(secondModule).toHaveAttribute('aria-expanded', 'true')
    await user.click(screen.getByRole('button', { name: /Actividad 2 Elegir el siguiente paso/ }))
    expect(onSelectStep).toHaveBeenCalledWith(2)
  })
})
