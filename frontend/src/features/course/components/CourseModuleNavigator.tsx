import type { LearningItem } from '../types'
import { buildCourseModules } from '../utils/courseModules'

interface CourseModuleNavigatorProps {
  lessons: LearningItem[]
  activeStep: number
  quizUnlocked: boolean
  onSelect: (index: number) => void
}

export function CourseModuleNavigator({
  lessons,
  activeStep,
  quizUnlocked,
  onSelect,
}: CourseModuleNavigatorProps) {
  const modules = buildCourseModules(lessons)
  const firstIncomplete = lessons.findIndex((lesson) => !lesson.completed)
  const lastAvailableLesson = firstIncomplete === -1 ? lessons.length - 1 : firstIncomplete
  const overviewActive = activeStep < 0

  return (
    <nav className="module-progress" aria-label="Módulos y actividades del curso">
      <button
        className={`module-item course-about-item ${overviewActive ? 'active' : ''}`}
        type="button"
        aria-current={overviewActive ? 'step' : undefined}
        onClick={() => onSelect(-1)}
      >
        <span className="module-item-marker" aria-hidden="true">i</span>
        <span className="module-item-copy">
          <strong>Acerca del curso</strong>
          <small>Objetivos, habilidades y contenido</small>
        </span>
      </button>

      {modules.map((module) => (
        <section className="module-route-group" aria-labelledby={`module-${module.number}-title`} key={module.number}>
          <header>
            <span aria-hidden="true">{module.number}</span>
            <div>
              <small>Módulo {module.number}</small>
              <strong id={`module-${module.number}-title`}>{module.title}</strong>
            </div>
          </header>
          <div className="module-item-list">
            {module.items.map(({ lesson, lessonIndex, activityNumber }) => {
              const available = lessonIndex <= lastAvailableLesson
              const label = activityNumber === null ? 'Video' : `Actividad ${activityNumber}`
              return (
                <button
                  className={`module-item ${activeStep === lessonIndex ? 'active' : ''} ${lesson.completed ? 'completed' : ''}`}
                  type="button"
                  disabled={!available}
                  aria-current={activeStep === lessonIndex ? 'step' : undefined}
                  onClick={() => onSelect(lessonIndex)}
                  key={lesson.id}
                >
                  <span className="module-item-marker" aria-hidden="true">
                    {lesson.completed ? '✓' : activityNumber ?? '▶'}
                  </span>
                  <span className="module-item-copy">
                    <strong>{label}</strong>
                    <small>{lesson.title}</small>
                    {lesson.completed && <span className="visually-hidden">, completada</span>}
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      ))}

      <button
        className={`module-item course-assessment-item ${activeStep === lessons.length ? 'active' : ''}`}
        type="button"
        disabled={!quizUnlocked}
        aria-current={activeStep === lessons.length ? 'step' : undefined}
        onClick={() => onSelect(lessons.length)}
      >
        <span className="module-item-marker" aria-hidden="true">★</span>
        <span className="module-item-copy">
          <strong>Evaluación final</strong>
          <small>Comprueba lo aprendido en el curso</small>
        </span>
      </button>
    </nav>
  )
}
