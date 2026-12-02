import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { CourseUnit, InteractionType, LearningItem } from '../types'
import { CourseOverview } from './CourseOverview'

function lesson(
  id: number,
  title: string,
  interactionType: InteractionType,
): LearningItem {
  return {
    id,
    title,
    summary: `Objetivo de ${title}`,
    content: `Enseñanza de ${title}`,
    interaction_type: interactionType,
    duration_minutes: interactionType === 'video' ? 8 : 6,
    interaction_prompt: 'Completa el contenido.',
    interaction_config: {},
    interaction_response: {},
    completed: false,
  }
}

function unit(): CourseUnit {
  return {
    id: 1,
    title: 'Bienestar y Seguridad Digital',
    slug: 'acoso-tecnologico',
    description: 'Aprende a recuperar el control de tu espacio digital.',
    order: 1,
    priority: 1,
    duration_minutes: 67,
    lessons: [
      lesson(1, 'Consentimiento y alcance digital', 'video'),
      lesson(2, 'Reconoce el permiso', 'guided'),
      lesson(3, 'Decide antes de compartir', 'decision'),
      lesson(4, 'Conecta cada regla', 'matching'),
      lesson(5, 'Practica una respuesta', 'practice'),
      lesson(6, 'Recupera el control', 'video'),
      lesson(7, 'Detecta las señales', 'guided'),
      lesson(8, 'Relaciona las protecciones', 'matching'),
      lesson(9, 'Responde con seguridad', 'practice'),
      lesson(10, 'Ordena el plan', 'safety_plan'),
    ],
    quiz_unlocked: false,
    quiz_questions: [],
    latest_quiz: null,
    certificate: null,
  }
}

describe('acerca del curso', () => {
  it('explica objetivos, habilidades y módulos antes de comenzar', async () => {
    const user = userEvent.setup()
    const onStart = vi.fn()

    render(<CourseOverview units={[unit()]} activeUnitIndex={0} onStart={onStart} />)

    expect(screen.getByRole('heading', { name: 'Bienestar y Seguridad Digital' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Qué aprenderás' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Habilidades que desarrollarás' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Contenido del curso' })).toBeVisible()
    const details = screen.getByLabelText('Detalles del curso')
    expect(details).toHaveTextContent('2 módulos')
    expect(details).toHaveTextContent('8 actividades')
    expect(screen.getByText(/Módulo 1 · 1 video · 4 actividades/)).toBeVisible()
    expect(screen.getByText(/Módulo 2 · 1 video · 4 actividades/)).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Comenzar módulo 1' }))
    expect(onStart).toHaveBeenCalledOnce()
  })
})
