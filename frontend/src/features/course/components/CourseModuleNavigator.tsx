import { useState } from 'react'
import type { LearningItem } from '../types'
import { buildCourseModules, getModuleForLesson, INTERACTION_SHORT_LABELS } from '../utils/courseModules'
import { PuzzleIcon } from './PuzzleIcon'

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
  const focusModule = getModuleForLesson(modules, activeStep)?.number
    ?? getModuleForLesson(modules, lastAvailableLesson)?.number
    ?? 1
  const [openState, setOpenState] = useState({ anchor: focusModule, open: [focusModule] })
  if (openState.anchor !== focusModule) {
    setOpenState({ anchor: focusModule, open: [focusModule] })
  }
  const toggleModule = (number: number) => setOpenState((current) => ({
    ...current,
    open: current.open.includes(number)
      ? current.open.filter((value) => value !== number)
      : [...current.open, number],
  }))
  const assessmentActive = activeStep === lessons.length

  return (
    <nav className="module-progress" aria-label="Módulos y actividades del curso">
      {modules.map((module) => {
        const done = module.items.filter(({ lesson }) => lesson.completed).length
        const open = openState.open.includes(module.number)
        const listId = `module-${module.number}-steps`
        return (
          <section className={`module-route-group ${open ? 'open' : ''}`} key={module.number}>
            <h3>
              <button
                className="module-route-toggle"
                type="button"
                aria-expanded={open}
                aria-controls={listId}
                onClick={() => toggleModule(module.number)}
              >
                <strong>Módulo {module.number} · {module.title}</strong>
                <span className="module-route-count">
                  <span className="visually-hidden">, </span>{done}/{module.items.length}
                  <span className="visually-hidden"> completados</span>
                </span>
                <PuzzleIcon name="chevron-right" size={16} />
              </button>
            </h3>
            <ol className="module-steps" id={listId} hidden={!open}>
              {module.items.map(({ lesson, lessonIndex, activityNumber }) => {
                const available = lessonIndex <= lastAvailableLesson
                const isNext = lessonIndex === firstIncomplete
                const isActive = activeStep === lessonIndex
                const state = lesson.completed ? 'done' : isNext ? 'next' : available ? 'open' : 'locked'
                const label = activityNumber === null ? 'Video' : `Actividad ${activityNumber}`
                return (
                  <li key={lesson.id}>
                    <button
                      className={`module-item is-${state} ${isActive ? 'active' : ''} ${lesson.completed ? 'completed' : ''}`}
                      type="button"
                      disabled={!available}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => onSelect(lessonIndex)}
                    >
                      <span className="module-item-marker" aria-hidden="true">
                        {lesson.completed
                          ? <PuzzleIcon name="check" size={14} />
                          : !available
                            ? <PuzzleIcon name="lock" size={13} />
                            : activityNumber ?? <PuzzleIcon name="play" size={15} />}
                      </span>
                      <span className="module-item-copy">
                        {activityNumber !== null && <span className="visually-hidden">{label} </span>}
                        <strong>{activityNumber === null ? label : lesson.title}</strong>
                        {isNext && (
                          <small>{INTERACTION_SHORT_LABELS[lesson.interaction_type]} · {lesson.duration_minutes} min</small>
                        )}
                        {isNext && !isActive && (
                          <span className="module-item-continue" aria-hidden="true">
                            Continuar <PuzzleIcon name="chevron-right" size={14} />
                          </span>
                        )}
                        {lesson.completed && <span className="visually-hidden">, completada</span>}
                        {!available && <span className="visually-hidden">, bloqueada</span>}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}

      <button
        className={`module-item course-assessment-item ${assessmentActive ? 'active' : ''}`}
        type="button"
        disabled={!quizUnlocked}
        aria-current={assessmentActive ? 'step' : undefined}
        onClick={() => onSelect(lessons.length)}
      >
        <span className="module-item-marker" aria-hidden="true"><PuzzleIcon name="spark" size={16} /></span>
        <span className="module-item-copy">
          <strong>Evaluación final</strong>
          {!quizUnlocked && <span className="visually-hidden">, bloqueada hasta completar las actividades</span>}
        </span>
        {!quizUnlocked && <PuzzleIcon name="lock" size={15} />}
      </button>
    </nav>
  )
}
