import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LoadErrorNotice, StateNotice } from '../../../shared/components/StateNotice'
import { useFocusOnChange } from '../../../shared/hooks/useFocusOnChange'
import { useAuth } from '../../auth/context/AuthContext'
import { getCourseThemeClass } from '../config/courseThemes'
import { CourseProgressPanel } from '../components/CourseProgressPanel'
import { CourseSafetyBanner } from '../components/CourseSafetyBanner'
import { CourseWelcome } from '../components/CourseWelcome'
import { PuzzleIcon } from '../components/PuzzleIcon'
import { LearningActivity } from '../components/LearningActivity'
import { CourseAssessment } from '../components/CourseAssessment'
import { ACTIVITY_ICONS } from '../config/activityTypes'
import { useCourse } from '../hooks/useCourse'
import type { CourseUnit, InteractionResponse, LearningItem } from '../types'
import { buildCourseModules, getActivityPosition, getModuleForLesson } from '../utils/courseModules'

// Todo curso sin avance empieza por su bienvenida, nunca directo en el video.
function needsWelcome(unit: CourseUnit) {
  return !unit.certificate && !unit.lessons.some((lesson) => lesson.completed)
}

function firstPendingStep(unit: CourseUnit) {
  const index = unit.lessons.findIndex((lesson) => !lesson.completed)
  return index === -1 ? unit.lessons.length : index
}

const revealError = (element: HTMLElement | null) => element?.scrollIntoView?.({ block: 'center' })

/** Solo desplaza la página cuando el inicio de la actividad no está a la vista. */
const revealPlayer = () => {
  // Se mide en el siguiente cuadro, cuando la lista de módulos del celular ya se cerró.
  window.requestAnimationFrame(() => {
    const player = document.querySelector('.course-player')
    const top = player?.getBoundingClientRect().top ?? 0
    if (top < 0 || top > window.innerHeight / 2) player?.scrollIntoView?.({ behavior: 'smooth' })
  })
}

export function CoursePage() {
  const course = useCourse()
  const { user } = useAuth()
  const location = useLocation()
  const { unitId: requestedUnitId } = (location.state ?? {}) as { unitId?: number }
  const [activeUnitIndex, setActiveUnitIndex] = useState(0)
  const [activeStep, setActiveStep] = useState(0)
  const [showOverview, setShowOverview] = useState(true)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  const initialized = useRef(false)
  const activeUnit = course.units[activeUnitIndex]
  const lessons = activeUnit?.lessons ?? []
  const activeLesson = activeStep < lessons.length ? lessons[activeStep] : null
  const modules = buildCourseModules(lessons)
  const activePosition = getActivityPosition(modules, activeStep)

  useEffect(() => {
    if (initialized.current || !course.units.length) return
    const pendingUnitIndex = course.units.findIndex((unit) => !unit.certificate)
    const lastOpenIndex = pendingUnitIndex === -1 ? course.units.length - 1 : pendingUnitIndex
    const requestedIndex = course.units.findIndex((unit) => unit.id === requestedUnitId)
    // Inicio puede pedir un curso concreto; uno bloqueado nunca se abre.
    const initialUnitIndex = requestedIndex !== -1 && requestedIndex <= lastOpenIndex ? requestedIndex : lastOpenIndex
    const initialUnit = course.units[initialUnitIndex]
    setActiveUnitIndex(initialUnitIndex)
    // Siempre se vuelve a donde quedó, sin importar por qué enlace llegó.
    setActiveStep(firstPendingStep(initialUnit))
    setShowOverview(needsWelcome(initialUnit))
    initialized.current = true
  }, [course.units, requestedUnitId])

  useEffect(() => {
    if (!activeUnit || activeStep <= lessons.length) return
    setActiveStep(0)
  }, [activeStep, activeUnit, lessons.length])

  const playerRef = useFocusOnChange<HTMLElement>(
    initialized.current && activeUnit ? `${activeUnit.id}-${showOverview ? 'overview' : activeStep}` : undefined,
  )

  const goToStep = (index: number) => {
    setDirection(index < activeStep ? 'back' : 'forward')
    setActiveStep(index)
  }

  const selectUnit = (index: number) => {
    const unit = course.units[index]
    if (!unit) return
    setDirection(index < activeUnitIndex ? 'back' : 'forward')
    setActiveUnitIndex(index)
    setActiveStep(firstPendingStep(unit))
    setShowOverview(needsWelcome(unit))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const selectActivity = (index: number) => {
    if (index < 0) {
      setDirection('back')
      setShowOverview(true)
      revealPlayer()
      return
    }
    setDirection(showOverview || index >= activeStep ? 'forward' : 'back')
    setActiveStep(index)
    setShowOverview(false)
    revealPlayer()
  }

  const completeActivity = async (
    lesson: LearningItem,
    completed: boolean,
    responseOverride?: InteractionResponse,
  ) => {
    await course.updateCompletion(lesson, completed, responseOverride)
  }

  const canMoveForward = Boolean(activeLesson?.completed)
  const nextUnitAvailable = Boolean(activeUnit?.certificate && course.units[activeUnitIndex + 1])
  const nextLesson = lessons[activeStep + 1]
  const nextModule = nextLesson ? getModuleForLesson(modules, activeStep + 1) : undefined
  const currentModule = getModuleForLesson(modules, activeStep)
  const crossesModuleBoundary = Boolean(
    nextModule && currentModule && nextModule.number !== currentModule.number,
  )
  const activitiesInModule = currentModule?.items.filter((item) => item.activityNumber !== null).length ?? 0

  const stepLabel = showOverview
    ? 'Bienvenida'
    : !activeLesson
      ? 'Evaluación final'
      : activeLesson.interaction_type === 'video'
        ? 'Video'
        : `Actividad ${activePosition.activityNumber} de ${activitiesInModule}`

  const nextTitle = nextLesson
    ? crossesModuleBoundary ? `Ir al módulo ${nextModule?.number}` : 'Siguiente actividad'
    : activeUnit?.certificate ? 'Ver mi certificado' : 'Ir a la evaluación final'
  const lockedReason = activeLesson?.interaction_type === 'video'
    ? 'Mira el video hasta el final para seguir'
    : 'Completa el puzzle para seguir'

  return (
    <div className={`page-wrap course-page ${getCourseThemeClass(activeUnit?.slug)}`}>
      {course.needsDiagnostic
        ? <header className="page-header"><h1>Curso</h1></header>
        : <h1 className="visually-hidden">{activeUnit ? activeUnit.title : 'Ruta de aprendizaje personalizada'}</h1>}

      {!course.units.length && !course.error && <div className="skeleton-block" role="status" aria-label="Cargando curso" />}
      {course.error && !course.units.length && (course.needsDiagnostic ? (
        <StateNotice
          icon="start"
          title="Tu curso empieza con la evaluación"
          action={<Link className="btn btn-primary" to="/evaluacion">Empezar la evaluación</Link>}
        >
          Responde 16 situaciones y armamos una ruta para ti.
        </StateNotice>
      ) : <LoadErrorNotice message={course.error} onRetry={course.retry} />)}

      {activeUnit && (
        <div className="course-workspace">
          <div className="course-main-column">
            <section ref={playerRef} className="course-player" aria-label={`Curso ${activeUnitIndex + 1}: ${activeUnit.title}`}>
              <div className="course-topbar">
                {!showOverview && activeLesson && currentModule ? (
                  <>
                    <span className="course-topbar-icon" aria-hidden="true">
                      <PuzzleIcon name={ACTIVITY_ICONS[activeLesson.interaction_type]} size={22} />
                    </span>
                    <div className="course-topbar-title">
                      <h2>{activeLesson.title}</h2>
                      <p>
                        Módulo {currentModule.number} · <span>{stepLabel}</span>
                        <span className="course-topbar-minutes"> · {activeLesson.duration_minutes} min</span>
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="course-topbar-place">
                    <span>Curso {activeUnitIndex + 1}</span> · <span>{stepLabel}</span>
                  </p>
                )}
                {!showOverview && activeLesson && currentModule && (
                  <ol className="course-topbar-dots" aria-label={`Avance del módulo ${currentModule.number}`}>
                    {currentModule.items.map((item) => (
                      <li
                        key={item.lesson.id}
                        className={[
                          item.lesson.completed ? 'is-done' : '',
                          item.lessonIndex === activeStep ? 'is-current' : '',
                        ].join(' ').trim()}
                      >
                        <span className="visually-hidden">
                          {item.activityNumber === null ? 'Video' : `Actividad ${item.activityNumber}`}
                          {item.lesson.completed ? ': completado' : ': pendiente'}
                          {item.lessonIndex === activeStep ? ' (actual)' : ''}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
                <CourseSafetyBanner />
              </div>

              <div
                className={`course-stage course-stage-${direction}`}
                key={`${activeUnit.id}-${showOverview ? 'overview' : activeStep}`}
              >
                {showOverview ? (
                  <CourseWelcome
                    units={course.units}
                    activeUnitIndex={activeUnitIndex}
                    onStart={() => {
                      setDirection('forward')
                      setActiveStep(firstPendingStep(activeUnit))
                      setShowOverview(false)
                    }}
                  />
                ) : activeLesson ? (
                  <LearningActivity
                    lesson={activeLesson}
                    unitSlug={activeUnit.slug}
                    saving={course.savingLessonId === activeLesson.id}
                    response={course.interactionResponses[activeLesson.id] ?? {}}
                    feedback={course.interactionFeedback[activeLesson.id]}
                    onResponseChange={(response) => course.setInteractionResponse(
                      activeLesson.id,
                      response,
                    )}
                    onCompletion={completeActivity}
                  />
                ) : (
                  <CourseAssessment
                    unit={activeUnit}
                    studentName={user?.full_name ?? ''}
                    answers={course.quizAnswers}
                    setAnswers={course.setQuizAnswers}
                    submitting={course.submittingUnitId === activeUnit.id}
                    nextCourseNumber={nextUnitAvailable ? activeUnitIndex + 2 : null}
                    onSubmit={course.submitQuiz}
                    onDownload={course.downloadCertificate}
                    onNextCourse={() => selectUnit(activeUnitIndex + 1)}
                    onReviewModule={(moduleNumber) => selectActivity(
                      modules.find((module) => module.number === moduleNumber)?.items[0]?.lessonIndex ?? 0,
                    )}
                  />
                )}
              </div>

              {/* Junto al botón que se acaba de pulsar: arriba quedaba fuera de la pantalla. */}
              {course.error && <div ref={revealError} className="alert alert-danger course-action-error" role="alert">{course.error}</div>}

              {/* La evaluación final trae sus propios botones. */}
              {!showOverview && activeLesson && <footer className="course-player-controls">
                {activeStep > 0 && <button
                  className="btn btn-outline-primary course-prev-button"
                  type="button"
                  onClick={() => goToStep(activeStep - 1)}
                >
                  <PuzzleIcon name="chevron-left" size={16} /> Anterior
                </button>}
                {activeStep < lessons.length && (
                  <button
                    key={canMoveForward ? 'ready' : 'locked'}
                    className={`btn btn-primary course-next-button ${canMoveForward ? 'is-ready' : 'is-locked'}`}
                    type="button"
                    disabled={!canMoveForward}
                    onClick={() => goToStep(Math.min(lessons.length, activeStep + 1))}
                  >
                    {canMoveForward ? (
                      <>
                        {nextTitle} <PuzzleIcon name="chevron-right" size={16} />
                      </>
                    ) : (
                      <>
                        <PuzzleIcon name="lock" size={16} /> {lockedReason}
                      </>
                    )}
                  </button>
                )}
              </footer>}
            </section>
          </div>

          <CourseProgressPanel
            units={course.units}
            activeUnitIndex={activeUnitIndex}
            lessons={lessons}
            activeStep={showOverview ? -1 : activeStep}
            onSelectUnit={selectUnit}
            onSelectStep={selectActivity}
          />
        </div>
      )}
    </div>
  )
}
