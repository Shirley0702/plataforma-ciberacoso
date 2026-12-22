import { useEffect, useState } from 'react'
import type { QuizResult } from '../types'
import { ExamSeal } from './ExamSeal'
import { PuzzleIcon } from './PuzzleIcon'

const MODULE_PASS_RATE = 0.8

interface ExamResultProps {
  result: QuizResult
  questionCount: number
  requiredCorrect: number
  onRetry: () => void
  onReviewModule: (moduleNumber: number) => void
}

function minutesUntil(retryAt: string | null | undefined) {
  if (!retryAt) return 0
  return Math.max(0, Math.ceil((new Date(retryAt).getTime() - Date.now()) / 60_000))
}

/** Minutos que faltan para volver a intentar; se actualiza sola mientras se espera. */
function useWaitingMinutes(retryAt: string | null | undefined) {
  const [minutes, setMinutes] = useState(() => minutesUntil(retryAt))
  useEffect(() => {
    setMinutes(minutesUntil(retryAt))
    if (!retryAt) return
    const timer = window.setInterval(() => setMinutes(minutesUntil(retryAt)), 5_000)
    return () => window.clearInterval(timer)
  }, [retryAt])
  return minutes
}

/** Resultado sin aprobar: qué repasar y cuándo se puede volver a intentar. */
export function ExamResult({
  result,
  questionCount,
  requiredCorrect,
  onRetry,
  onReviewModule,
}: ExamResultProps) {
  const waiting = useWaitingMinutes(result.retry_at)
  const correct = Math.round(result.score_percentage * questionCount / 100)
  const missing = Math.max(1, requiredCorrect - correct)
  const modules = result.module_scores ?? []
  const weakest = modules.reduce<(typeof modules)[number] | null>(
    (current, module) => (
      !current || module.correct / module.total < current.correct / current.total ? module : current
    ),
    null,
  )
  const attemptsLeft = waiting ? 0 : result.attempts_left
  const minutesLabel = `${waiting} ${waiting === 1 ? 'minuto' : 'minutos'}`

  return (
    <div className="exam-layout">
      <div className="exam-aside">
        <ExamSeal
          reveal
          label={`${correct} de ${questionCount} respuestas correctas`}
          segments={Array.from({ length: questionCount }, (_, index) => (index < correct ? 'correct' : 'missed'))}
        >
          <strong>{correct}</strong>
          <small>de {questionCount}</small>
        </ExamSeal>
        {typeof attemptsLeft === 'number' && (
          <span className="exam-attempts">
            {attemptsLeft === 0
              ? 'Sin intentos por ahora'
              : attemptsLeft === 1 ? 'Queda 1 intento' : `Quedan ${attemptsLeft} intentos`}
          </span>
        )}
      </div>
      <div>
        <h2>
          {waiting
            ? `Vuelve en ${minutesLabel}`
            : missing === 1 ? 'Te faltó 1 para aprobar' : `Te faltaron ${missing} para aprobar`}
        </h2>
        <p>{waiting ? 'Usaste todos tus intentos. Mientras tanto, repasa.' : 'Repasa y vuelve a intentarlo.'}</p>
        {modules.length > 0 && (
          <ul className="exam-modules">
            {modules.map((module) => (
              <li key={module.module}>
                <button type="button" onClick={() => onReviewModule(module.module)}>
                  <strong>Módulo {module.module}</strong>
                  <span className="exam-bar" aria-hidden="true">
                    <i
                      className={module.correct / module.total >= MODULE_PASS_RATE ? 'is-strong' : ''}
                      style={{ width: `${module.correct / module.total * 100}%` }}
                    />
                  </span>
                  <span className="exam-module-foot">
                    <span>{module.correct} de {module.total}</span>
                    <span>Repasar <PuzzleIcon name="chevron-right" size={12} /></span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="exam-actions">
          <button className="btn btn-primary" type="button" onClick={() => onReviewModule(weakest?.module ?? 1)}>
            Repasar módulo {weakest?.module ?? 1} <PuzzleIcon name="chevron-right" size={16} />
          </button>
          <button className="btn btn-outline-primary" type="button" disabled={waiting > 0} onClick={onRetry}>
            {waiting ? `Reintentar en ${waiting} min` : 'Reintentar'}
          </button>
        </div>
      </div>
    </div>
  )
}
