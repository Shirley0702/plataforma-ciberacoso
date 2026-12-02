import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import type { CourseUnit } from '../types'
import { CourseAssessment } from './CourseAssessment'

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
  quiz_questions: [],
  latest_quiz: { score_percentage: 100, passed: true },
  certificate: {
    verification_code: 'CERT-001',
    download_url: '/courses/certificates/CERT-001/download/',
  },
}

function renderAssessment(unit: CourseUnit) {
  render(
    <MemoryRouter>
      <CourseAssessment
        unit={unit}
        answers={{}}
        setAnswers={vi.fn()}
        result={null}
        submitting={false}
        onSubmit={vi.fn()}
        onDownload={vi.fn()}
      />
    </MemoryRouter>,
  )
}

describe('evaluación final del curso', () => {
  it('ofrece evaluar la plataforma después de certificar el curso', () => {
    renderAssessment(completedCourse)
    expect(screen.getByRole('link', { name: 'Evaluar la plataforma' }))
      .toHaveAttribute('href', '/evaluar-plataforma')
  })

  it('oculta la evaluación de la plataforma mientras el curso no está certificado', () => {
    renderAssessment({ ...completedCourse, certificate: null })
    expect(screen.queryByRole('link', { name: 'Evaluar la plataforma' }))
      .not.toBeInTheDocument()
  })
})
