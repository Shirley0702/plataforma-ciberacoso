import { render, screen } from '@testing-library/react'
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
  it('mantiene visibles el avance, los cursos, módulos y actividades', () => {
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
    const aboutButton = screen.getByRole('button', { name: /Acerca del curso.*Objetivos/ })
    const activityButton = screen.getByRole('button', { name: /Actividad 1 Reconocer una señal.*completada/ })
    expect(unitButton).toBeVisible()
    expect(aboutButton).toBeVisible()
    expect(activityButton).toBeVisible()
    expect(unitButton.compareDocumentPosition(aboutButton) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(unitButton.compareDocumentPosition(activityButton) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.queryByText('Avance del curso')).not.toBeInTheDocument()
  })
})
