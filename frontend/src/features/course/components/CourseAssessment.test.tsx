import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import type { CourseUnit } from '../types'
import { CourseAssessment } from './CourseAssessment'

const quizQuestions = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  text: `Situación de aprendizaje ${index + 1}`,
  options: [
    { id: (index + 1) * 10 + 1, label: `Respuesta protectora ${index + 1}` },
    { id: (index + 1) * 10 + 2, label: `Respuesta alternativa ${index + 1}` },
    { id: (index + 1) * 10 + 3, label: `Respuesta de riesgo ${index + 1}` },
  ],
}))

const completedCourse: CourseUnit = {
  id: 1,
  title: 'Ruta personalizada',
  slug: 'ruta-personalizada',
  description: 'Ruta de prueba',
  order: 1,
  priority: 1,
  duration_minutes: 20,
  lessons: [],
  quiz_unlocked: true,
  quiz_questions: quizQuestions,
  latest_quiz: { score_percentage: 100, passed: true },
  certificate: {
    verification_code: 'CERT-001',
    download_url: '/courses/certificates/CERT-001/download/',
  },
}

function AssessmentHarness({
  unit = completedCourse,
  onSubmit = vi.fn().mockResolvedValue(false),
}: {
  unit?: CourseUnit
  onSubmit?: (unit: CourseUnit) => Promise<boolean>
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  return (
    <MemoryRouter>
      <CourseAssessment
        unit={unit}
        answers={answers}
        setAnswers={setAnswers}
        result={null}
        submitting={false}
        onSubmit={onSubmit}
        onDownload={vi.fn()}
      />
    </MemoryRouter>
  )
}

describe('evaluación final del curso', () => {
  it('mantiene una estructura accesible en la primera situación', async () => {
    const { container } = render(<AssessmentHarness />)
    const accessibility = await axe(container)
    expect(accessibility.violations).toEqual([])
  })

  it('presenta una situación a la vez y exige responder antes de avanzar', async () => {
    const user = userEvent.setup()
    render(<AssessmentHarness />)

    expect(screen.getByText('Pregunta 1 de 10')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Situación de aprendizaje 1' })).toBeInTheDocument()
    expect(screen.queryByRole('group', { name: 'Situación de aprendizaje 2' })).not.toBeInTheDocument()

    const nextButton = screen.getByRole('button', { name: 'Siguiente pregunta →' })
    expect(nextButton).toBeDisabled()
    await user.click(screen.getByRole('radio', { name: 'Respuesta protectora 1' }))
    expect(nextButton).toBeEnabled()
    await user.click(nextButton)

    expect(screen.getByText('Pregunta 2 de 10')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '← Pregunta anterior' })).toBeEnabled()
  })

  it('revisa las diez respuestas antes de enviarlas y no entrega automáticamente', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(true)
    render(<AssessmentHarness onSubmit={onSubmit} />)

    for (let index = 1; index <= 10; index += 1) {
      await user.click(screen.getByRole('radio', { name: `Respuesta protectora ${index}` }))
      await user.click(screen.getByRole('button', {
        name: index === 10 ? 'Revisar respuestas' : 'Siguiente pregunta →',
      }))
    }

    expect(screen.getByRole('heading', { name: 'Comprueba tus 10 respuestas' })).toBeInTheDocument()
    expect(screen.getByText('Lista para entregar')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Entregar evaluación' }))
    expect(onSubmit).toHaveBeenCalledWith(completedCourse)
  })

  it('ofrece evaluar la plataforma después de certificar el curso', () => {
    render(<AssessmentHarness />)
    expect(screen.getByRole('link', { name: 'Evaluar la plataforma' }))
      .toHaveAttribute('href', '/evaluar-plataforma')
  })

  it('oculta la evaluación de la plataforma mientras el curso no está certificado', () => {
    render(<AssessmentHarness unit={{ ...completedCourse, certificate: null }} />)
    expect(screen.queryByRole('link', { name: 'Evaluar la plataforma' }))
      .not.toBeInTheDocument()
  })
})
