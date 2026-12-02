import type { Dispatch, SetStateAction } from 'react'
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

export function CourseAssessment({
  unit,
  answers,
  setAnswers,
  result,
  submitting,
  onSubmit,
  onDownload,
}: CourseAssessmentProps) {
  const latestResult = result ?? unit.latest_quiz
  const quizTitleId = `quiz-title-${unit.id}`

  return (
    <>
      <section className={`course-assessment ${unit.quiz_unlocked ? '' : 'locked'}`} aria-labelledby={quizTitleId}>
        <span className="eyebrow">Evaluación final del curso</span>
        <h2 id={quizTitleId}>Pon en práctica lo aprendido · meta 80%</h2>
        {!unit.quiz_unlocked ? (
          <p>Completa los videos y las actividades de ambos módulos para desbloquear esta evaluación.</p>
        ) : (
          <>
            {unit.quiz_questions.map((question, index) => (
              <fieldset className="quiz-question" key={question.id}>
                <legend>{index + 1}. {question.text}</legend>
                {question.options.map((option) => (
                  <label className={answers[question.id] === option.id ? 'selected' : ''} key={option.id}>
                    <input
                      type="radio"
                      name={`quiz-${question.id}`}
                      checked={answers[question.id] === option.id}
                      onChange={() => setAnswers((current) => ({ ...current, [question.id]: option.id }))}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </fieldset>
            ))}
            <button
              className="btn btn-primary btn-lg"
              type="button"
              disabled={submitting}
              onClick={() => void onSubmit(unit)}
            >
              {submitting ? 'Revisando…' : 'Comprobar mi aprendizaje'}
            </button>
          </>
        )}
      </section>

      {latestResult && (
        <section id={`resultado-cuestionario-${unit.id}`} className={`quiz-result ${latestResult.passed ? 'passed' : 'pending'}`}>
          <span className="eyebrow">Último resultado</span>
          <h2>{latestResult.score_percentage}%</h2>
          <p>{latestResult.passed ? 'Superaste la evaluación. Tu certificado ya está disponible.' : 'Aún puedes fortalecer algunas ideas. Regresa a las actividades y vuelve a intentarlo sin penalización.'}</p>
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
