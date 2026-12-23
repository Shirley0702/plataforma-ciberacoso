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
  onReviewModule = vi.fn(),
  nextCourseNumber = null,
}: {
  unit?: CourseUnit
  onReviewModule?: (moduleNumber: number) => void
  nextCourseNumber?: number | null
  onSubmit?: (unit: CourseUnit) => Promise<boolean>
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  return (
    <MemoryRouter>
      <CourseAssessment
        unit={unit}
        answers={answers}
        setAnswers={setAnswers}
        studentName="Ana Vera"
        submitting={false}
        nextCourseNumber={nextCourseNumber}
        onSubmit={onSubmit}
        onDownload={vi.fn()}
        onNextCourse={vi.fn()}
        onReviewModule={onReviewModule}
      />
    </MemoryRouter>
  )
}

const openCourse: CourseUnit = { ...completedCourse, latest_quiz: null, certificate: null }

const failedCourse: CourseUnit = {
  ...openCourse,
  latest_quiz: {
    id: 7,
    score_percentage: 60,
    passed: false,
    module_scores: [{ module: 1, correct: 4, total: 5 }, { module: 2, correct: 2, total: 5 }],
    attempts_left: 2,
    retry_at: null,
  },
}

describe('evaluación final del curso', () => {
  it.each([
    ['pregunta', openCourse],
    ['resultado', failedCourse],
    ['certificado', completedCourse],
  ])('mantiene una estructura accesible: %s', async (_, unit) => {
    const { container } = render(<AssessmentHarness unit={unit} />)
    const accessibility = await axe(container)
    expect(accessibility.violations).toEqual([])
  })

  it('presenta una situación a la vez y exige responder antes de avanzar', async () => {
    const user = userEvent.setup()
    render(<AssessmentHarness unit={openCourse} />)

    expect(screen.getByRole('group', { name: /Pregunta 1 de 10/ })).toBeInTheDocument()
    const nextButton = screen.getByRole('button', { name: 'Siguiente' })
    expect(nextButton).toBeDisabled()
    await user.click(screen.getByRole('radio', { name: 'Respuesta protectora 1' }))
    await user.click(nextButton)

    expect(screen.getByRole('group', { name: /Pregunta 2 de 10/ })).toBeInTheDocument()
    expect(screen.queryByRole('group', { name: /Pregunta 1 de 10/ })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Pregunta anterior' })).toBeEnabled()
  })

  it('permite cambiar una respuesta antes de entregar y no entrega automáticamente', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(true)
    render(<AssessmentHarness unit={openCourse} onSubmit={onSubmit} />)

    for (let index = 1; index <= 10; index += 1) {
      await user.click(screen.getByRole('radio', { name: `Respuesta protectora ${index}` }))
      await user.click(screen.getByRole('button', { name: index === 10 ? 'Revisar' : 'Siguiente' }))
    }
    expect(screen.getByRole('heading', { name: 'Todo respondido' })).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: /Cambiar respuesta 3/ }))
    await user.click(screen.getByRole('radio', { name: 'Respuesta alternativa 3' }))
    await user.click(screen.getByRole('button', { name: 'Revisar' }))
    await user.click(screen.getByRole('button', { name: 'Entregar' }))
    expect(onSubmit).toHaveBeenCalledWith(openCourse)
  })

  it('sin aprobar indica qué módulo repasar y permite reintentar', async () => {
    const user = userEvent.setup()
    const onReviewModule = vi.fn()
    render(<AssessmentHarness unit={failedCourse} onReviewModule={onReviewModule} />)

    expect(screen.getByRole('heading', { name: 'Te faltaron 2 para aprobar' })).toBeInTheDocument()
    expect(screen.getByText('Quedan 2 intentos')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Módulo 2.*Repasar/ }))
    expect(onReviewModule).toHaveBeenCalledWith(2)
    await user.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(screen.getByRole('group', { name: /Pregunta 1 de 10/ })).toBeInTheDocument()
  })

  it('sin intentos disponibles dice cuánto falta', () => {
    const retryAt = new Date(Date.now() + 26.5 * 60_000).toISOString()
    render(<AssessmentHarness unit={{
      ...failedCourse,
      latest_quiz: { ...failedCourse.latest_quiz!, attempts_left: 0, retry_at: retryAt },
    }} />)
    expect(screen.getByRole('heading', { name: 'Vuelve en 27 minutos' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Reintentar en 27 min' })).toBeDisabled()
  })

  it('al aprobar muestra el certificado y no repite el cuestionario', () => {
    const { rerender } = render(<AssessmentHarness />)
    expect(screen.getByRole('heading', { name: '¡Terminaste el curso, Ana!' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Descargar PDF' })).toBeInTheDocument()
    expect(screen.queryByRole('radio')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Evaluar la plataforma' }))
      .toHaveAttribute('href', '/evaluar-plataforma')

    rerender(<AssessmentHarness nextCourseNumber={2} />)
    expect(screen.getByRole('button', { name: 'Ir al curso 2' })).toBeInTheDocument()
  })
})
