import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LoadErrorNotice, StateNotice } from '../../../shared/components/StateNotice'
import { useAuth } from '../../auth/context/AuthContext'
import { getCourseThemeClass } from '../config/courseThemes'
import { CourseProgressPanel } from '../components/CourseProgressPanel'
import { CourseSafetyBanner } from '../components/CourseSafetyBanner'
import { CourseWelcome } from '../components/CourseWelcome'
import { LearningActivity } from '../components/LearningActivity'
import { CourseAssessment } from '../components/CourseAssessment'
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

export function CoursePage() {
  const course = useCourse()
  const { user } = useAuth()
  const location = useLocation()
  const { resume: resumeRequested = false, unitId: requestedUnitId } = (
    (location.state ?? {}) as { resume?: boolean; unitId?: number }
  )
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
    const started = initialUnit.lessons.some((lesson) => lesson.completed)
    setActiveUnitIndex(initialUnitIndex)
    setActiveStep(resumeRequested && started ? firstPendingStep(initialUnit) : 0)
    setShowOverview(needsWelcome(initialUnit))
    initialized.current = true
  }, [course.units, requestedUnitId, resumeRequested])

  useEffect(() => {
    if (!activeUnit || activeStep <= lessons.length) return
    setActiveStep(0)
  }, [activeStep, activeUnit, lessons.length])

  const goToStep = (index: number) => {
    setDirection(index < activeStep ? 'back' : 'forward')
    setActiveStep(index)
  }

  const selectUnit = (index: number) => {
    const unit = course.units[index]
    if (!unit) return
    setDirection(index < activeUnitIndex ? 'back' : 'forward')
    setActiveUnitIndex(index)
    setActiveStep(0)
    setShowOverview(needsWelcome(unit))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const selectActivity = (index: number) => {
    if (index < 0) {
      setDirection('back')
      setShowOverview(true)
      document.querySelector('.course-stage')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    setDirection(showOverview || index >= activeStep ? 'forward' : 'back')
    setActiveStep(index)
    setShowOverview(false)
    document.querySelector('.course-stage')?.scrollIntoView({ behavior: 'smooth' })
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
  const nextPosition = nextLesson ? getActivityPosition(modules, activeStep + 1) : null
  const activitiesInModule = currentModule?.items.filter((item) => item.activityNumber !== null).length ?? 0

  const stepLabel = showOverview
    ? 'Bienvenida'
    : !activeLesson
      ? 'Evaluación final'
      : activeLesson.interaction_type === 'video'
        ? 'Video'
        : `Actividad ${activePosition.activityNumber} de ${activitiesInModule}`

  const nextHint = nextLesson && !crossesModuleBoundary
    ? `Siguiente · ${nextPosition?.activityNumber ?? ''} de ${activitiesInModule}`
    : 'Siguiente'
  const nextTitle = nextLesson
    ? crossesModuleBoundary ? `Módulo ${nextModule?.number}` : nextLesson.title
    : 'Evaluación final'
  const lockedReason = activeLesson?.interaction_type === 'video'
    ? 'Mira el video hasta el final para seguir'
    : 'Completa el puzzle para seguir'

  return (
    <div className={`page-wrap course-page ${getCourseThemeClass(activeUnit?.slug)}`}>
      <h1 className="visually-hidden">
        {activeUnit ? activeUnit.title : 'Ruta de aprendizaje personalizada'}
      </h1>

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
            <section className="course-player" aria-label={`Curso ${activeUnitIndex + 1}: ${activeUnit.title}`}>
              <div className="course-topbar">
                <p className="course-topbar-place">
                  <span>Curso {activeUnitIndex + 1}</span>
                  {!showOverview && currentModule && <> · <strong>Módulo {currentModule.number}</strong></>}
                  {' · '}<span>{stepLabel}</span>
                </p>
                {!showOverview && currentModule && (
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
                    moduleNumber={activePosition.moduleNumber}
                    activityNumber={activePosition.activityNumber}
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
                <button
                  className="btn btn-outline-primary course-prev-button"
                  type="button"
                  disabled={activeStep === 0}
                  onClick={() => goToStep(Math.max(0, activeStep - 1))}
                >
                  ‹ Anterior
                </button>
                {nextUnitAvailable ? (
                  <button
                    className="btn btn-primary course-next-button is-ready"
                    type="button"
                    onClick={() => selectUnit(activeUnitIndex + 1)}
                  >
                    <span className="course-next-copy">
                      <small>Siguiente</small>
                      <strong>Curso {activeUnitIndex + 2}</strong>
                    </span>
                    <span className="course-next-icon"><NextArrowIcon /></span>
                  </button>
                ) : activeStep < lessons.length && (
                  <button
                    key={canMoveForward ? 'ready' : 'locked'}
                    className={`btn btn-primary course-next-button ${canMoveForward ? 'is-ready' : 'is-locked'}`}
                    type="button"
                    disabled={!canMoveForward}
                    onClick={() => goToStep(Math.min(lessons.length, activeStep + 1))}
                  >
                    {canMoveForward ? (
                      <>
                        <span className="course-next-copy">
                          <small>{nextHint}</small>
                          <strong>{nextTitle}</strong>
                        </span>
                        <span className="course-next-icon"><NextArrowIcon /></span>
                      </>
                    ) : (
                      <>
                        <span className="course-next-copy"><strong>{lockedReason}</strong></span>
                        <span className="course-next-icon"><LockIcon /></span>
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
            progressPercentage={course.progressPercentage}
            onSelectUnit={selectUnit}
            onSelectStep={selectActivity}
          />
        </div>
      )}
    </div>
  )
}

function NextArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  )
}
