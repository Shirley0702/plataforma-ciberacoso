import { useState, type CSSProperties } from 'react'
import type { CourseUnit, LearningItem } from '../types'
import { CourseModuleNavigator } from './CourseModuleNavigator'
import { CourseUnitNavigator } from './CourseUnitNavigator'

interface CourseProgressPanelProps {
  units: CourseUnit[]
  activeUnitIndex: number
  lessons: LearningItem[]
  activeStep: number
  progressPercentage: number
  onSelectUnit: (index: number) => void
  onSelectStep: (index: number) => void
}

export function CourseProgressPanel({
  units,
  activeUnitIndex,
  lessons,
  activeStep,
  progressPercentage,
  onSelectUnit,
  onSelectStep,
}: CourseProgressPanelProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false)
  const activeUnit = units[activeUnitIndex]
  const completedLessons = lessons.filter((lesson) => lesson.completed).length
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
            Curso {activeUnitIndex + 1} de {units.length} · {completedLessons} de {lessons.length}
          </small>
          <strong>{activeUnit?.title}</strong>
        </div>
        <button
          className={`course-about-button ${overviewActive ? 'active' : ''}`}
          type="button"
          aria-label="Acerca del curso. Objetivos, habilidades y contenido"
          aria-current={overviewActive ? 'step' : undefined}
          title="Acerca del curso"
          onClick={() => onSelectStep(-1)}
        >
          <span aria-hidden="true">i</span>
        </button>
        <button
          className="course-progress-toggle"
          type="button"
          aria-expanded={mobileExpanded}
          aria-controls="course-progress-detail"
          onClick={() => setMobileExpanded((current) => !current)}
        >
          {mobileExpanded ? 'Ocultar detalle' : 'Ver detalle'}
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
                onSelect={onSelectStep}
              />
            )}
            onSelect={onSelectUnit}
          />
        </section>
      </div>
    </aside>
  )
}
