import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getErrorMessage, tokenStorage } from '../../../shared/api/httpClient'
import { LoadErrorNotice } from '../../../shared/components/StateNotice'
import { QuickExitButton } from '../../../shared/components/QuickExitButton'
import type { DiagnosticQuestion } from '../types'
import { diagnosticDraftStorage } from '../diagnosticDraftStorage'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'

const GROUP_SIZE = 4

export function DiagnosticPage() {
  const navigate = useNavigate()
  const [initialDraft] = useState(() => diagnosticDraftStorage.load())
  const [questions, setQuestions] = useState<DiagnosticQuestion[]>([])
  const [answers, setAnswers] = useState<Record<number, number>>(initialDraft.answers)
  const [currentIndex, setCurrentIndex] = useState(initialDraft.currentIndex)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')

  const load = useCallback(() => {
    setError('')
    setLoading(true)
    api.get<DiagnosticQuestion[]>('/diagnostics/questions/')
      .then(({ data }) => {
        setQuestions(data)
        setCurrentIndex((index) => Math.min(index, Math.max(data.length - 1, 0)))
      })
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false))
  }, [])

  useEffect(load, [load])

  useEffect(() => {
    diagnosticDraftStorage.save({ answers, currentIndex })
  }, [answers, currentIndex])


  const question = questions[currentIndex]
  const answered = questions.filter((item) => Boolean(answers[item.id])).length
  const isLast = currentIndex === questions.length - 1
  const groups = Array.from({ length: Math.ceil(questions.length / GROUP_SIZE) }, (_, group) => (
    questions.slice(group * GROUP_SIZE, (group + 1) * GROUP_SIZE).map((item, offset) => ({
      item,
      index: group * GROUP_SIZE + offset,
    }))
  ))
  const currentGroup = Math.floor(currentIndex / GROUP_SIZE)
  const hasAnswer = Boolean(question && answers[question.id])

  const submit = async () => {
    setError('')
    if (answered !== questions.length) {
      setError('Responde todos los escenarios antes de generar tu ruta.')
      return
    }
    setSubmitting(true)
    try {
      await api.post('/diagnostics/submit/', {
        answers: questions.map((item) => ({
          question_id: item.id,
          option_id: answers[item.id],
        })),
      })
      diagnosticDraftStorage.clear()
      navigate('/panel', { replace: true, state: { diagnosticCompleted: true } })
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  const quickExit = () => {
    diagnosticDraftStorage.clear()
    tokenStorage.clear()
    window.location.replace('https://www.google.com/')
  }

  const continueFlow = () => {
    if (!question || !answers[question.id]) {
      setError('Selecciona la opción que más se aproxima a tu experiencia.')
      return
    }
    setError('')
    if (isLast) void submit()
    else {
      setDirection('forward')
      setCurrentIndex((index) => index + 1)
    }
  }

  const goBack = () => {
    setDirection('back')
    setCurrentIndex((index) => index - 1)
  }

  return (
    <div className="page-wrap scenario-page">
      <header className="scenario-header">
        <h1>Evaluación</h1>
        <span className="scenario-privacy">
          <PuzzleIcon name="lock" size={14} />
          Confidencial · orientativa · sin respuestas correctas
        </span>
        <QuickExitButton className="scenario-exit" onExit={quickExit} />
      </header>

      {!loading && questions.length > 0 && (
        <div
          className="scenario-groups"
          role="progressbar"
          aria-label="Progreso de la evaluación"
          aria-valuemin={1}
          aria-valuemax={questions.length}
          aria-valuenow={currentIndex + 1}
          aria-valuetext={`Escenario ${currentIndex + 1} de ${questions.length}`}
        >
          {groups.map((group, groupIndex) => (
            <div className={`scenario-group ${groupIndex === currentGroup ? 'current' : ''}`} key={groupIndex}>
              <small aria-hidden="true">
                <span>Parte {groupIndex + 1}</span>
                {groupIndex === currentGroup && <span>{currentIndex - groupIndex * GROUP_SIZE + 1} de {group.length}</span>}
              </small>
              <div className="scenario-segments" aria-hidden="true">
                {group.map(({ item, index }) => (
                  <span
                    className={`scenario-segment ${answers[item.id] ? 'answered' : ''} ${index === currentIndex ? 'current' : ''}`}
                    key={item.id}
                  >
                    <i />
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {error && !loading && !question && <LoadErrorNotice message={error} onRetry={load} />}
      {error && question && <div className="alert alert-danger" role="alert">{error}</div>}
      {loading && <div className="skeleton-block" role="status" aria-label="Cargando escenarios" />}

      {!loading && question && (
        <section
          key={question.id}
          className={`scenario-card scenario-enter-${direction}`}
          aria-labelledby={`scenario-${question.id}`}
        >
          <small className="scenario-count">Escenario {currentIndex + 1} de {questions.length}</small>
          <h2 id={`scenario-${question.id}`}>{question.text}</h2>
          <div className="scenario-options" role="radiogroup" aria-labelledby={`scenario-${question.id}`}>
            {question.options.map((option, index) => {
              const selected = answers[question.id] === option.id
              return (
                <label
                  className={`scenario-option ${selected ? 'selected' : ''}`}
                  style={{ animationDelay: `${index * 70}ms` }}
                  key={option.id}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    checked={selected}
                    onChange={() => {
                      setAnswers((current) => ({ ...current, [question.id]: option.id }))
                      setError('')
                    }}
                  />
                  <span className="option-letter" aria-hidden="true">
                    {selected ? <PuzzleIcon name="check" size={16} /> : String.fromCharCode(65 + index)}
                  </span>
                  <span>{option.label}</span>
                </label>
              )
            })}
          </div>
        </section>
      )}

      {!loading && question && (
        <div className="scenario-controls">
          <button
            className="scenario-back"
            type="button"
            aria-label="Escenario anterior"
            title="Escenario anterior"
            disabled={currentIndex === 0 || submitting}
            onClick={goBack}
          >
            <PuzzleIcon name="chevron-left" size={20} />
          </button>
          <span className="scenario-hint" id="scenario-hint" aria-live="polite">
            {hasAnswer ? 'Listo, puedes seguir' : 'Elige una opción para seguir'}
          </span>
          <button
            className={`btn btn-primary scenario-next ${hasAnswer ? 'ready' : ''}`}
            type="button"
            disabled={submitting || !hasAnswer}
            aria-describedby="scenario-hint"
            onClick={continueFlow}
          >
            {submitting ? 'Generando tu ruta…' : isLast ? 'Generar mi curso personalizado' : 'Siguiente escenario'}
            {!submitting && <PuzzleIcon name="chevron-right" size={16} />}
          </button>
        </div>
      )}
    </div>
  )
}
