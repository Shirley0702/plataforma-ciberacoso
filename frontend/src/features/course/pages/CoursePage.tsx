import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getCourseThemeClass } from '../config/courseThemes'
import { CourseProgressPanel } from '../components/CourseProgressPanel'
import { CourseSafetyBanner } from '../components/CourseSafetyBanner'
import { CourseOverview } from '../components/CourseOverview'
import { LearningActivity } from '../components/LearningActivity'
import { CourseAssessment } from '../components/CourseAssessment'
import { useCourse } from '../hooks/useCourse'
import type { InteractionResponse, LearningItem } from '../types'
import { buildCourseModules, getActivityPosition, getModuleForLesson } from '../utils/courseModules'

export function CoursePage() {
  const course = useCourse()
  const location = useLocation()
  const resumeRequested = Boolean((location.state as { resume?: boolean } | null)?.resume)
  const [activeUnitIndex, setActiveUnitIndex] = useState(0)
  const [activeStep, setActiveStep] = useState(0)
  const [showOverview, setShowOverview] = useState(true)
  const initialized = useRef(false)
  const activeUnit = course.units[activeUnitIndex]
  const lessons = activeUnit?.lessons ?? []
  const activeLesson = activeStep < lessons.length ? lessons[activeStep] : null
  const modules = buildCourseModules(lessons)
  const activePosition = getActivityPosition(modules, activeStep)

  useEffect(() => {
    if (initialized.current || !course.units.length) return
    const pendingUnitIndex = course.units.findIndex((unit) => !unit.certificate)
    const initialUnitIndex = pendingUnitIndex === -1 ? course.units.length - 1 : pendingUnitIndex
    const initialUnit = course.units[initialUnitIndex]
    const started = initialUnit.lessons.some((lesson) => lesson.completed)
    const firstPending = initialUnit.lessons.findIndex((lesson) => !lesson.completed)
    setActiveUnitIndex(initialUnitIndex)
    setActiveStep(resumeRequested && started
      ? (firstPending === -1 ? initialUnit.lessons.length : firstPending)
      : 0)
    setShowOverview(!initialUnit.certificate && !started)
    initialized.current = true
  }, [course.units, resumeRequested])

  useEffect(() => {
    if (!activeUnit || activeStep <= lessons.length) return
    setActiveStep(0)
  }, [activeStep, activeUnit, lessons.length])

  const selectUnit = (index: number) => {
    const unit = course.units[index]
    if (!unit) return
    setActiveUnitIndex(index)
    setActiveStep(0)
    setShowOverview(!unit.certificate && !unit.lessons.some((lesson) => lesson.completed))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const selectActivity = (index: number) => {
    if (index < 0) {
      setShowOverview(true)
      document.querySelector('.course-stage')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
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

  return (
    <div className={`page-wrap course-page ${getCourseThemeClass(activeUnit?.slug)}`}>
      <header className="page-header course-header">
        <div>
          <span className="eyebrow">
            {course.units.length
              ? `Ruta personalizada · ${course.units.length} ${course.units.length === 1 ? 'curso asignado' : 'cursos asignados'}`
              : 'Curso interactivo · aprende, descubre y practica'}
          </span>
          <h1>{activeUnit ? activeUnit.title : 'Ruta de aprendizaje personalizada'}</h1>
          <p>
            {activeUnit
              ? course.units.length === 1
                ? 'La evaluación preparó este curso para tu recorrido.'
                : 'La evaluación organizó varios cursos. Cada uno contiene módulos con video y actividades prácticas.'
              : 'Completa primero la evaluación para generar tu ruta.'}
          </p>
        </div>
      </header>

      {course.error && <div className="alert alert-danger" role="alert">{course.error}</div>}
      {!course.units.length && !course.error && <div className="skeleton-block" aria-label="Cargando curso" />}
      {course.error && !course.units.length && <p><Link to="/evaluacion">Volver a la evaluación</Link></p>}

      {activeUnit && (
        <div className="course-workspace">
          <main className="course-main-column">
            <CourseSafetyBanner />
            <section className="course-player" aria-labelledby={`unit-${activeUnit.id}`}>
              <div className="course-player-topbar">
                <div>
                  <span className="eyebrow">Curso {activeUnitIndex + 1} de {course.units.length}</span>
                  <h2 id={`unit-${activeUnit.id}`}>{activeUnit.title}</h2>
                </div>
                <span className="unit-completion">
                  {lessons.filter((lesson) => lesson.completed).length}/{lessons.length} contenidos
                </span>
              </div>

              <div className="course-stage" key={`${activeUnit.id}-${activeStep}`}>
                {showOverview ? (
                  <CourseOverview
                    units={course.units}
                    activeUnitIndex={activeUnitIndex}
                    onStart={() => { setActiveStep(0); setShowOverview(false) }}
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
                    answers={course.quizAnswers}
                    setAnswers={course.setQuizAnswers}
                    result={course.quizResults[activeUnit.id] ?? null}
                    submitting={course.submittingUnitId === activeUnit.id}
                    onSubmit={course.submitQuiz}
                    onDownload={course.downloadCertificate}
                  />
                )}
              </div>

              {!showOverview && <footer className="course-player-controls">
                <button
                  className="btn btn-outline-primary"
                  type="button"
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep((current) => Math.max(0, current - 1))}
                >
                  ← Anterior
                </button>
                {nextUnitAvailable ? (
                  <button
                    className="btn btn-primary"
                    type="button"
                    onClick={() => selectUnit(activeUnitIndex + 1)}
                  >
                    Continuar al curso {activeUnitIndex + 2} →
                  </button>
                ) : (
                  <button
                    className="btn btn-primary"
                    type="button"
                    disabled={!canMoveForward || activeStep >= lessons.length}
                    onClick={() => setActiveStep((current) => Math.min(lessons.length, current + 1))}
                  >
                    {crossesModuleBoundary
                      ? `Continuar al módulo ${nextModule?.number} →`
                      : 'Siguiente actividad →'}
                  </button>
                )}
              </footer>}
            </section>
          </main>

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
