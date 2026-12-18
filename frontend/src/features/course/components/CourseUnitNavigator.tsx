import type { ReactNode } from 'react'
import type { CourseUnit } from '../types'
import { PuzzleIcon } from './PuzzleIcon'

interface CourseUnitNavigatorProps {
  units: CourseUnit[]
  activeIndex: number
  activeUnitDetails?: ReactNode
  onSelect: (index: number) => void
}

export function CourseUnitNavigator({
  units,
  activeIndex,
  activeUnitDetails,
  onSelect,
}: CourseUnitNavigatorProps) {
  return (
    <>
      <nav className="unit-navigator" aria-label="Cursos de la ruta personalizada">
        {units.map((unit, index) => {
          const unlocked = index === 0 || Boolean(units[index - 1]?.certificate)
          const completed = Boolean(unit.certificate)
          const active = activeIndex === index
          const state = completed ? 'Completada' : unlocked ? 'Disponible' : 'Bloqueada'
          return (
            <button
              className={`unit-tab ${active ? 'active' : ''} ${completed ? 'completed' : ''} ${unlocked ? '' : 'locked'}`}
              type="button"
              disabled={!unlocked}
              aria-current={active ? 'step' : undefined}
              aria-label={`Curso ${index + 1}: ${unit.title}. ${state}`}
              title={unlocked ? unit.title : 'Completa el curso anterior para continuar'}
              onClick={() => onSelect(index)}
              key={unit.id}
            >
              {completed && !active && <PuzzleIcon name="check" size={14} />}
              {!unlocked && <PuzzleIcon name="lock" size={14} />}
              <span>{active ? `Curso ${index + 1}` : index + 1}</span>
            </button>
          )
        })}
      </nav>
      {activeUnitDetails && <div className="course-route-modules">{activeUnitDetails}</div>}
    </>
  )
}
