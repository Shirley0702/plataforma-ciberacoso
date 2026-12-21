import type { CSSProperties } from 'react'
import { getCourseSkills } from '../config/courseAbout'
import type { CourseUnit } from '../types'
import { buildCourseModules } from '../utils/courseModules'
import { PuzzleIcon } from './PuzzleIcon'

interface CourseWelcomeProps {
  units: CourseUnit[]
  activeUnitIndex: number
  onStart: () => void
}

const delay = (ms: number) => ({ '--welcome-delay': `${ms}ms` }) as CSSProperties

export function CourseWelcome({ units, activeUnitIndex, onStart }: CourseWelcomeProps) {
  const activeUnit = units[activeUnitIndex]
  if (!activeUnit) return null

  const modules = buildCourseModules(activeUnit.lessons)
  const activityCount = activeUnit.lessons.filter((lesson) => (
    lesson.interaction_type !== 'video'
  )).length
  const skills = getCourseSkills(activeUnit.slug)
  const started = activeUnit.lessons.some((lesson) => lesson.completed)
  const heroPoster = modules[0]?.items[0]?.lesson.interaction_config?.poster_url

  return (
    <section className="course-welcome" aria-labelledby="course-welcome-title">
      <header className="course-welcome-hero">
        <div className="course-welcome-copy">
          <span className="course-welcome-badge">
            <PuzzleIcon name="spark" size={14} />
            Curso {activeUnitIndex + 1} de {units.length} · Bienvenida
          </span>
          <h2 id="course-welcome-title">{activeUnit.title}</h2>
          <p>{activeUnit.description}</p>
          <ul className="course-welcome-metrics" aria-label="Detalles del curso">
            <li><PuzzleIcon name="mosaic" size={16} /><span><strong>{modules.length}</strong> módulos</span></li>
            <li><PuzzleIcon name="puzzle" size={16} /><span><strong>{activityCount}</strong> actividades</span></li>
            <li><PuzzleIcon name="clock" size={16} /><span><strong>{activeUnit.duration_minutes}</strong> min</span></li>
          </ul>
          <div className="course-welcome-actions">
            <button className="btn btn-primary course-welcome-start" type="button" onClick={onStart}>
              {started ? 'Continuar el curso' : 'Empezar el curso'}
              <PuzzleIcon name="chevron-right" size={16} />
            </button>
            <small><PuzzleIcon name="shield" size={14} /> Tu avance se guarda solo · Sin datos personales</small>
          </div>
        </div>
        <div className="course-welcome-art" aria-hidden="true">
          {heroPoster
            ? <img src={heroPoster} alt="" />
            : <span className="course-welcome-mark"><PuzzleIcon name="compass" size={48} /></span>}
          <span className="course-welcome-play"><PuzzleIcon name="play" size={24} /></span>
        </div>
      </header>

      <section className="course-welcome-section" aria-labelledby="course-welcome-route" style={delay(140)}>
        <h3 id="course-welcome-route">Tu recorrido</h3>
        <ol className="course-welcome-route">
          {modules.map((module, index) => {
            const activities = module.items.filter((item) => item.activityNumber !== null).length
            const poster = module.items[0]?.lesson.interaction_config?.poster_url
            return (
              <li key={module.number} style={delay(220 + index * 120)}>
                <div className="course-welcome-thumb">
                  {poster ? <img src={poster} alt="" loading="lazy" /> : <PuzzleIcon name="play" size={24} />}
                  <span>Módulo {module.number}</span>
                </div>
                <strong>{module.title}</strong>
                <small>
                  <PuzzleIcon name="play" size={13} /> 1 video
                  <PuzzleIcon name="puzzle" size={13} /> {activities} actividades
                </small>
              </li>
            )
          })}
          <li className="course-welcome-goal" style={delay(220 + modules.length * 120)}>
            <div className="course-welcome-thumb">
              <PuzzleIcon name="award" size={40} />
              <span>Meta</span>
            </div>
            <strong>Evaluación final y certificado</strong>
            <small><PuzzleIcon name="check" size={13} /> Al terminar los módulos</small>
          </li>
        </ol>
      </section>

      <section className="course-welcome-section" aria-labelledby="course-welcome-skills" style={delay(320)}>
        <h3 id="course-welcome-skills">Lo que lograrás</h3>
        <ul className="course-welcome-skills">
          {skills.map((skill, index) => (
            <li key={skill.label} style={delay(400 + index * 70)}>
              <span><PuzzleIcon name={skill.icon} size={20} /></span>
              {skill.label}
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
