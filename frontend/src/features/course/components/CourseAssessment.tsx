import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import { useFocusOnChange } from '../../../shared/hooks/useFocusOnChange'
import { StateNotice } from '../../../shared/components/StateNotice'
import type { CourseUnit } from '../types'
import { CourseCertificate } from './CourseCertificate'
import { ExamResult } from './ExamResult'
import { ExamSeal, type SealSegment } from './ExamSeal'
import { PuzzleIcon } from './PuzzleIcon'
import { shuffleOptions } from './interactions/puzzleShuffle'

interface CourseAssessmentProps {
  unit: CourseUnit
  studentName: string
  answers: Record<number, number>
  setAnswers: Dispatch<SetStateAction<Record<number, number>>>
  submitting: boolean
  nextCourseNumber: number | null
  onSubmit: (unit: CourseUnit) => Promise<boolean>
  onDownload: (unit: CourseUnit) => Promise<void>
  onNextCourse: () => void
  onReviewModule: (moduleNumber: number) => void
}

export function CourseAssessment({
  unit,
  studentName,
  answers,
  setAnswers,
  submitting,
  nextCourseNumber,
  onSubmit,
  onDownload,
  onNextCourse,
  onReviewModule,
}: CourseAssessmentProps) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [reviewing, setReviewing] = useState(false)
  const [retrying, setRetrying] = useState(false)
  const latestResult = unit.latest_quiz
  const questions = unit.quiz_questions
  const questionCount = questions.length
  const requiredCorrect = Math.ceil(questionCount * 0.8)
  const question = questions[questionIndex]
  // En el orden guardado la respuesta correcta se repite en el mismo lugar.
  const options = shuffleOptions(question?.options ?? [])
  const showResult = Boolean(latestResult && !latestResult.passed && !retrying)

  const stepRef = useFocusOnChange<HTMLElement>(
    `${unit.id}-${unit.certificate ? 'certificado' : showResult ? `resultado-${latestResult?.id}` : reviewing ? 'revision' : questionIndex}`,
  )

  useEffect(() => {
    setQuestionIndex(0)
    setReviewing(false)
    setRetrying(false)
  }, [unit.id])

  // Al llegar el resultado de una entrega se deja de reintentar.
  useEffect(() => setRetrying(false), [latestResult?.id])

  const retry = () => {
    setAnswers((current) => Object.fromEntries(
      Object.entries(current).filter(([id]) => !questions.some((item) => item.id === Number(id))),
    ))
    setQuestionIndex(0)
    setReviewing(false)
    setRetrying(true)
  }

  const goBack = () => {
    if (reviewing) setReviewing(false)
    else setQuestionIndex((current) => Math.max(0, current - 1))
  }

  const goForward = () => {
    // Si solo se cambiaba una respuesta, se vuelve directo a la revisión.
    if (questions.every((item) => answers[item.id])) {
      setReviewing(true)
      return
    }
    if (questionIndex === questionCount - 1) setReviewing(true)
    else setQuestionIndex(questionIndex + 1)
  }

  const segments = questions.map((item, index): SealSegment => {
    if (!reviewing && index === questionIndex && !answers[item.id]) return 'current'
    return answers[item.id] ? 'answered' : 'empty'
  })
  const answeredCount = questions.filter((item) => answers[item.id]).length

  return (
    <section className="exam" ref={stepRef} id={`resultado-cuestionario-${unit.id}`} aria-label="Evaluación final">
      {unit.certificate ? (
        <CourseCertificate
          certificate={unit.certificate}
          courseTitle={unit.title}
          studentName={studentName}
          score={latestResult?.passed && questionCount
            ? `${Math.round(latestResult.score_percentage * questionCount / 100)} de ${questionCount}`
            : null}
          nextCourseNumber={nextCourseNumber}
          onDownload={() => void onDownload(unit)}
          onNextCourse={onNextCourse}
        />
      ) : !unit.quiz_unlocked ? (
        <StateNotice icon="lock" title="Primero completa los dos módulos">
          La evaluación se abre al terminar los videos y las actividades.
        </StateNotice>
      ) : !question ? (
        <StateNotice icon="lock" title="Evaluación no disponible">
          Vuelve a intentarlo más tarde.
        </StateNotice>
      ) : showResult && latestResult ? (
        <ExamResult
          result={latestResult}
          questionCount={questionCount}
          requiredCorrect={requiredCorrect}
          onRetry={retry}
          onReviewModule={onReviewModule}
        />
      ) : (
        <div className="exam-layout">
          <div className="exam-aside">
            <ExamSeal segments={segments} label={`${answeredCount} de ${questionCount} respondidas`}>
              <strong>{reviewing ? answeredCount : questionIndex + 1}</strong>
              <small>de {questionCount}</small>
            </ExamSeal>
            <span className="exam-attempts">Apruebas con {requiredCorrect}</span>
          </div>

          {reviewing ? (
            <div>
              <h2>Todo respondido</h2>
              <p>Toca un número si quieres cambiar algo.</p>
              <ol className="exam-numbers">
                {questions.map((item, index) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-label={`Cambiar respuesta ${index + 1}: ${item.text}`}
                      onClick={() => {
                        setQuestionIndex(index)
                        setReviewing(false)
                      }}
                    >
                      {index + 1}
                    </button>
                  </li>
                ))}
              </ol>
              <div className="exam-navigation">
                <button className="exam-back" type="button" aria-label="Volver a las preguntas" onClick={goBack}>
                  <PuzzleIcon name="chevron-left" size={18} />
                </button>
                <button className="btn btn-primary" type="button" disabled={submitting} onClick={() => void onSubmit(unit)}>
                  {submitting ? 'Revisando…' : 'Entregar'} <PuzzleIcon name="check" size={16} />
                </button>
              </div>
            </div>
          ) : (
            <div>
              <fieldset className="exam-question" key={question.id}>
                <legend>
                  <h2>
                    <span className="visually-hidden">Pregunta {questionIndex + 1} de {questionCount}: </span>
                    {question.text}
                  </h2>
                </legend>
                {options.map((option, optionIndex) => {
                  const selected = answers[question.id] === option.id
                  return (
                    <label className={selected ? 'is-selected' : ''} key={option.id}>
                      <input
                        className="visually-hidden"
                        type="radio"
                        name={`quiz-${question.id}`}
                        checked={selected}
                        onChange={() => setAnswers((current) => ({ ...current, [question.id]: option.id }))}
                      />
                      <span className="exam-option-mark" aria-hidden="true">
                        {selected ? <PuzzleIcon name="check" size={16} /> : String.fromCharCode(65 + optionIndex)}
                      </span>
                      <span>{option.label}</span>
                    </label>
                  )
                })}
              </fieldset>
              <div className="exam-navigation">
                {questionIndex > 0 && <button
                  className="exam-back"
                  type="button"
                  aria-label="Pregunta anterior"
                  onClick={goBack}
                >
                  <PuzzleIcon name="chevron-left" size={18} />
                </button>}
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={!answers[question.id]}
                  onClick={goForward}
                >
                  {questionIndex === questionCount - 1 || answeredCount === questionCount ? 'Revisar' : 'Siguiente'}
                  {' '}<PuzzleIcon name="chevron-right" size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
