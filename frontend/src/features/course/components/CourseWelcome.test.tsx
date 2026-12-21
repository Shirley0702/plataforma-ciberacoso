import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { CourseUnit, InteractionType, LearningItem } from '../types'
import { CourseWelcome } from './CourseWelcome'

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
      lesson(7, 'Clasifica las acciones', 'classification'),
      lesson(8, 'Construye el kit', 'toolkit'),
      lesson(9, 'Completa la regla', 'completion'),
      lesson(10, 'Ordena el plan', 'safety_plan'),
    ],
    quiz_unlocked: false,
    quiz_questions: [],
    latest_quiz: null,
    certificate: null,
  }
}

describe('bienvenida al curso', () => {
  it('da la bienvenida con recorrido y logros antes del primer video', async () => {
    const user = userEvent.setup()
    const onStart = vi.fn()

    render(<CourseWelcome units={[unit()]} activeUnitIndex={0} onStart={onStart} />)

    expect(screen.getByRole('heading', { name: 'Bienestar y Seguridad Digital' })).toBeVisible()
    expect(screen.getByText(/Curso 1 de 1 · Bienvenida/)).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Tu recorrido' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Lo que lograrás' })).toBeVisible()
    const details = screen.getByLabelText('Detalles del curso')
    expect(details).toHaveTextContent('2 módulos')
    expect(details).toHaveTextContent('8 actividades')
    expect(screen.getByText('Módulo 1')).toBeVisible()
    expect(screen.getByText('Módulo 2')).toBeVisible()
    expect(screen.getByText('Evaluación final y certificado')).toBeVisible()
    expect(screen.getByText('Aplicar consentimiento digital')).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Empezar el curso' }))
    expect(onStart).toHaveBeenCalledOnce()
  })

  it('ofrece continuar cuando ya hay avance', () => {
    const started = unit()
    started.lessons[1].completed = true
    render(<CourseWelcome units={[started]} activeUnitIndex={0} onStart={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Continuar el curso' })).toBeVisible()
  })
})
