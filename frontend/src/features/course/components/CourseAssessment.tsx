import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import { Link } from 'react-router-dom'
import type { CourseUnit, QuizResult } from '../types'

interface CourseAssessmentProps {
  unit: CourseUnit
  answers: Record<number, number>
  setAnswers: Dispatch<SetStateAction<Record<number, number>>>
  result: QuizResult | null
  submitting: boolean
  onSubmit: (unit: CourseUnit) => Promise<boolean>
  onDownload: (unit: CourseUnit) => Promise<void>
}

const ASSESSMENT_PHASES = [
  { id: 'recognize', label: 'Reconocer', description: 'Identifica señales y criterios.' },
  { id: 'decide', label: 'Decidir', description: 'Compara opciones y consecuencias.' },
  { id: 'act', label: 'Actuar', description: 'Elige respuestas seguras y aplicables.' },
] as const

function phaseIndexFor(questionIndex: number, questionCount: number) {
  if (!questionCount) return 0
  const progress = questionIndex / questionCount
  if (progress < 0.3) return 0
  if (progress < 0.7) return 1
  return 2
}

export function CourseAssessment({
  unit,
  answers,
  setAnswers,
  result,
  submitting,
  onSubmit,
  onDownload,
}: CourseAssessmentProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [reviewing, setReviewing] = useState(false)
  const latestResult = result ?? unit.latest_quiz
  const quizTitleId = `quiz-title-${unit.id}`
  const questionCount = unit.quiz_questions.length
  const answeredCount = useMemo(
    () => unit.quiz_questions.filter((question) => Boolean(answers[question.id])).length,
    [answers, unit.quiz_questions],
  )
  const requiredCorrect = Math.ceil(questionCount * 0.8)
  const currentQuestion = unit.quiz_questions[currentQuestionIndex]
  const currentPhaseIndex = phaseIndexFor(currentQuestionIndex, questionCount)
  const correctAnswers = latestResult
    ? Math.round(latestResult.score_percentage * questionCount / 100)
    : 0

  useEffect(() => {
    setCurrentQuestionIndex(0)
    setReviewing(false)
  }, [unit.id])

  const editQuestion = (index: number) => {
    setCurrentQuestionIndex(index)
    setReviewing(false)
  }

  const moveToNext = () => {
    if (currentQuestionIndex === questionCount - 1) {
      setReviewing(true)
      return
    }
    setCurrentQuestionIndex((current) => current + 1)
  }

  return (
    <>
      <section className={`course-assessment ${unit.quiz_unlocked ? '' : 'locked'}`} aria-labelledby={quizTitleId}>
        <div className="assessment-heading">
          <div>
            <span className="eyebrow">Evaluación final del curso</span>
            <h2 id={quizTitleId}>Demuestra lo que puedes reconocer, decidir y hacer</h2>
            <p>
              Son {questionCount} situaciones del curso. Necesitas {requiredCorrect} respuestas correctas
              para alcanzar el 80%; puedes revisar todo antes de entregar.
            </p>
          </div>
          {unit.quiz_unlocked && questionCount > 0 && (
            <div className="assessment-evidence" aria-label={`${answeredCount} de ${questionCount} respuestas guardadas`}>
              <strong>{answeredCount}/{questionCount}</strong>
              <span>respondidas</span>
            </div>
          )}
        </div>

        {!unit.quiz_unlocked ? (
          <div className="assessment-locked-message">
            <strong>Primero completa el recorrido de aprendizaje</strong>
            <p>La evaluación se habilita después de ver los videos y resolver las actividades de ambos módulos.</p>
          </div>
        ) : questionCount === 0 ? (
          <p>La evaluación de este curso aún no está disponible.</p>
        ) : (
          <>
            <ol className="assessment-phases" aria-label="Etapas de la evaluación">
              {ASSESSMENT_PHASES.map((phase, index) => {
                const isCurrent = !reviewing && index === currentPhaseIndex
                const isComplete = reviewing || index < currentPhaseIndex
                return (
                  <li className={`${isCurrent ? 'current' : ''} ${isComplete ? 'complete' : ''}`} key={phase.id}>
                    <span>{index + 1}</span>
                    <div>
                      <strong>{phase.label}</strong>
                      <small>{phase.description}</small>
                    </div>
                  </li>
                )
              })}
            </ol>

            {!reviewing && currentQuestion ? (
              <div className="assessment-question-stage">
                <div className="assessment-progress-row">
                  <span>Pregunta {currentQuestionIndex + 1} de {questionCount}</span>
                  <strong>{ASSESSMENT_PHASES[currentPhaseIndex].label}</strong>
                </div>
                <progress aria-label="Progreso de la evaluación" max={questionCount} value={currentQuestionIndex + 1} />

                <fieldset className="quiz-question">
                  <legend>{currentQuestion.text}</legend>
                  <p className="quiz-question-help">Elige la opción que aplicarías en una situación real.</p>
                  {currentQuestion.options.map((option, optionIndex) => (
                    <label className={answers[currentQuestion.id] === option.id ? 'selected' : ''} key={option.id}>
                      <input
                        type="radio"
                        name={`quiz-${currentQuestion.id}`}
                        checked={answers[currentQuestion.id] === option.id}
                        onChange={() => setAnswers((current) => ({ ...current, [currentQuestion.id]: option.id }))}
                      />
                      <span className="quiz-option-marker" aria-hidden="true">{String.fromCharCode(65 + optionIndex)}</span>
                      <span>{option.label}</span>
                    </label>
                  ))}
                </fieldset>

                <div className="assessment-navigation">
                  <button
                    className="btn btn-outline-primary"
                    type="button"
                    disabled={currentQuestionIndex === 0}
                    onClick={() => setCurrentQuestionIndex((current) => Math.max(0, current - 1))}
                  >
                    ← Pregunta anterior
                  </button>
                  <button
                    className="btn btn-primary"
                    type="button"
                    disabled={!answers[currentQuestion.id]}
                    onClick={moveToNext}
                  >
                    {currentQuestionIndex === questionCount - 1 ? 'Revisar respuestas' : 'Siguiente pregunta →'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="assessment-review">
                <div className="assessment-review-heading">
                  <div>
                    <span className="eyebrow">Revisión final</span>
                    <h3>Comprueba tus {questionCount} respuestas</h3>
                    <p>No se enviará nada hasta que pulses el botón de entrega.</p>
                  </div>
                  <strong>{answeredCount === questionCount ? 'Lista para entregar' : `${questionCount - answeredCount} pendientes`}</strong>
                </div>

                <ol className="assessment-review-list">
                  {unit.quiz_questions.map((question, index) => {
                    const selectedOption = question.options.find((option) => option.id === answers[question.id])
                    return (
                      <li key={question.id}>
                        <span className="review-question-number">{index + 1}</span>
                        <div>
                          <small>{ASSESSMENT_PHASES[phaseIndexFor(index, questionCount)].label}</small>
                          <strong>{question.text}</strong>
                          <span className={selectedOption ? 'answered' : 'unanswered'}>
                            {selectedOption?.label ?? 'Sin respuesta'}
                          </span>
                        </div>
                        <button className="btn btn-outline-primary" type="button" onClick={() => editQuestion(index)}>
                          {selectedOption ? 'Revisar' : 'Responder'}
                        </button>
                      </li>
                    )
                  })}
                </ol>

                <div className="assessment-navigation">
                  <button className="btn btn-outline-primary" type="button" onClick={() => editQuestion(questionCount - 1)}>
                    ← Volver a las preguntas
                  </button>
                  <button
                    className="btn btn-primary"
                    type="button"
                    disabled={submitting || answeredCount !== questionCount}
                    onClick={() => void onSubmit(unit)}
                  >
                    {submitting ? 'Revisando…' : 'Entregar evaluación'}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {latestResult && (
        <section id={`resultado-cuestionario-${unit.id}`} className={`quiz-result ${latestResult.passed ? 'passed' : 'pending'}`} aria-live="polite">
          <div className="quiz-result-score">
            <span className="eyebrow">Último resultado</span>
            <strong>{latestResult.score_percentage}%</strong>
          </div>
          <div>
            <h2>{latestResult.passed ? 'Aprendizaje demostrado' : 'Aún puedes reforzar algunas decisiones'}</h2>
            <p>
              Acertaste {correctAnswers} de {questionCount} situaciones.{' '}
              {latestResult.passed
                ? 'Alcanzaste la meta y tu certificado ya está disponible.'
                : `La meta es ${requiredCorrect} de ${questionCount}. Repasa los módulos: tras 3 intentos fallidos hay que esperar 30 minutos.`}
            </p>
          </div>
        </section>
      )}

      {unit.certificate && (
        <section className="certificate-card">
          <div>
            <span className="eyebrow light">Certificación emitida</span>
            <h2>¡Completaste este curso!</h2>
            <p>Código verificable: <strong>{unit.certificate.verification_code}</strong></p>
          </div>
          <div className="certificate-actions">
            <button className="btn btn-light" type="button" onClick={() => void onDownload(unit)}>
              Descargar certificado PDF
            </button>
            <Link className="btn btn-outline-light" to="/evaluar-plataforma">
              Evaluar la plataforma
            </Link>
          </div>
        </section>
      )}
    </>
  )
}
