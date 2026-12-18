import { getCourseSkills } from '../config/courseAbout'
import type { CourseUnit } from '../types'
import { buildCourseModules } from '../utils/courseModules'
import { PuzzleIcon } from './PuzzleIcon'

interface CourseOverviewProps {
  units: CourseUnit[]
  activeUnitIndex: number
  onStart: () => void
}

export function CourseOverview({ units, activeUnitIndex, onStart }: CourseOverviewProps) {
  const activeUnit = units[activeUnitIndex]
  if (!activeUnit) return null

  const modules = buildCourseModules(activeUnit.lessons)
  const activityCount = activeUnit.lessons.filter((lesson) => (
    lesson.interaction_type !== 'video'
  )).length
  const skills = getCourseSkills(activeUnit.slug)

  return (
    <section className="course-overview" aria-labelledby="course-overview-title">
      <header className="course-overview-hero">
        <div>
          <span className="course-overview-badge">
            Curso {activeUnitIndex + 1} de {units.length} · Acerca del curso
          </span>
          <h2 id="course-overview-title">{activeUnit.title}</h2>
          <p>{activeUnit.description}</p>
          <div className="course-overview-metrics" aria-label="Detalles del curso">
            <span><strong>{modules.length}</strong> módulos</span>
            <span><strong>{activityCount}</strong> actividades</span>
            <span><strong>{activeUnit.duration_minutes}</strong> min aproximados</span>
          </div>
        </div>
        <div className="course-overview-symbol" aria-hidden="true">
          <PuzzleIcon name="compass" size={42} />
          <span>{activeUnitIndex + 1}/{units.length}</span>
        </div>
      </header>

      <section className="course-about-section" aria-labelledby="learning-outcomes-title">
        <h3 id="learning-outcomes-title">Qué aprenderás</h3>
        <ul className="course-learning-outcomes">
          {modules.flatMap((module) => [module.summary, module.items[0]?.lesson.content])
            .filter((item): item is string => Boolean(item))
            .map((item, index) => (
              <li key={`${index}-${item}`}>
                <span aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
        </ul>
      </section>

      <section className="course-about-section" aria-labelledby="course-skills-title">
        <h3 id="course-skills-title">Habilidades que desarrollarás</h3>
        <div className="course-skill-list">
          {skills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </section>

      <section className="course-about-section" aria-labelledby="course-content-title">
        <h3 id="course-content-title">Contenido del curso</h3>
        <div className="course-module-summary-list">
          {modules.map((module) => {
            const activities = module.items.filter((item) => item.activityNumber !== null)
            return (
              <article key={module.number}>
                <span className="course-module-number">{module.number}</span>
                <div>
                  <strong>{module.title}</strong>
                  <p>{module.summary}</p>
                  <small>
                    Módulo {module.number} · 1 video · {activities.length} actividades · {module.durationMinutes} min
                  </small>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <footer className="course-overview-actions">
        <p>Tu avance se guarda solo. Las actividades no solicitan nombres ni relatos personales.</p>
        <button className="btn btn-primary" type="button" onClick={onStart}>
          Comenzar módulo 1
        </button>
      </footer>
    </section>
  )
}
