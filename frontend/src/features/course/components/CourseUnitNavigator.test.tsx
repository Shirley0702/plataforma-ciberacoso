import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { CourseUnit } from '../types'
import { CourseUnitNavigator } from './CourseUnitNavigator'

function unit(id: number, certificate: CourseUnit['certificate'] = null): CourseUnit {
  return {
    id,
    title: `Tema ${id}`,
    slug: `tema-${id}`,
    description: 'Descripción',
    order: id,
    priority: id,
    duration_minutes: 30,
    lessons: [],
    quiz_unlocked: false,
    quiz_questions: [],
    latest_quiz: null,
    certificate,
  }
}

describe('navegación secuencial de cursos', () => {
  it('mantiene bloqueado el siguiente curso hasta certificar el anterior', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const { rerender } = render(
      <CourseUnitNavigator units={[unit(1), unit(2)]} activeIndex={0} onSelect={onSelect} />,
    )

    expect(screen.getByRole('button', { name: /Curso 2.*Bloqueada/ })).toBeDisabled()
    rerender(
      <CourseUnitNavigator
        units={[unit(1, { verification_code: 'ABC', download_url: '/certificado' }), unit(2)]}
        activeIndex={0}
        onSelect={onSelect}
      />,
    )
    await user.click(screen.getByRole('button', { name: /Curso 2.*Disponible/ }))
    expect(onSelect).toHaveBeenCalledWith(1)
  })

  it('muestra los módulos del curso activo inmediatamente debajo de él', () => {
    render(
      <CourseUnitNavigator
        units={[unit(1), unit(2)]}
        activeIndex={0}
        activeUnitDetails={<span>Módulos del curso activo</span>}
        onSelect={vi.fn()}
      />,
    )

    const activeUnit = screen.getByRole('button', { name: /Curso 1.*Disponible/ })
    const activeDetails = screen.getByText('Módulos del curso activo')
    const nextUnit = screen.getByRole('button', { name: /Curso 2.*Bloqueada/ })
    expect(activeUnit.compareDocumentPosition(activeDetails) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(activeDetails.compareDocumentPosition(nextUnit) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
