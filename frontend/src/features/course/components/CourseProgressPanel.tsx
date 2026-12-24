import { useState, type CSSProperties } from 'react'
import type { CourseUnit, LearningItem } from '../types'
import { courseProgress } from '../utils/courseProgress'
import { CourseModuleNavigator } from './CourseModuleNavigator'
import { CourseUnitNavigator } from './CourseUnitNavigator'

interface CourseProgressPanelProps {
  units: CourseUnit[]
  activeUnitIndex: number
  lessons: LearningItem[]
  activeStep: number
  onSelectUnit: (index: number) => void
  onSelectStep: (index: number) => void
}

export function CourseProgressPanel({
  units,
  activeUnitIndex,
  lessons,
  activeStep,
  onSelectUnit,
  onSelectStep,
}: CourseProgressPanelProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false)
  const activeUnit = units[activeUnitIndex]
  const progressPercentage = courseProgress(activeUnit).percentage
  // En el celular la lista tapa la actividad: al elegir, se cierra y deja ver lo elegido.
  const selectStep = (index: number) => {
    setMobileExpanded(false)
    onSelectStep(index)
  }
  const selectUnit = (index: number) => {
    setMobileExpanded(false)
    onSelectUnit(index)
  }
  const overviewActive = activeStep < 0
  const ringStyle = { '--course-ring-value': `${progressPercentage}%` } as CSSProperties

  return (
    <aside className="course-progress-panel" aria-label="Panel de progreso del curso">
      <header className="course-progress-panel-header">
        <div className="course-progress-ring" style={ringStyle}>
          <strong aria-hidden="true">{progressPercentage}%</strong>
          <progress className="visually-hidden" value={progressPercentage} max="100" aria-label="Tu progreso">
            {progressPercentage}%
          </progress>
        </div>
        <div className="course-progress-current">
          <small>
            Curso {activeUnitIndex + 1} de {units.length}
          </small>
          <strong>{activeUnit?.title}</strong>
        </div>
        <button
          className={`course-about-button ${overviewActive ? 'active' : ''}`}
          type="button"
          aria-label="Bienvenida al curso. Recorrido y logros"
          aria-current={overviewActive ? 'step' : undefined}
          title="Bienvenida al curso"
          onClick={() => selectStep(-1)}
        >
          <span aria-hidden="true">i</span>
        </button>
        <button
          className="btn btn-outline-primary course-progress-toggle"
          type="button"
          aria-expanded={mobileExpanded}
          aria-controls="course-progress-detail"
          onClick={() => setMobileExpanded((current) => !current)}
        >
          {mobileExpanded ? 'Ocultar módulos' : 'Ver módulos'}
        </button>
      </header>

      <div id="course-progress-detail" className={`course-progress-panel-body ${mobileExpanded ? 'expanded' : 'collapsed'}`}>
        <section className="course-progress-navigation" aria-label="Tu ruta">
          <CourseUnitNavigator
            units={units}
            activeIndex={activeUnitIndex}
            activeUnitDetails={activeUnit && (
              <CourseModuleNavigator
                lessons={lessons}
                activeStep={activeStep}
                quizUnlocked={activeUnit.quiz_unlocked}
                onSelect={selectStep}
              />
            )}
            onSelect={selectUnit}
          />
        </section>
      </div>
    </aside>
  )
}
