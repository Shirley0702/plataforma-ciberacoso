import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { api, getErrorMessage } from '../../../shared/api/httpClient'
import { StateNotice } from '../../../shared/components/StateNotice'
import { QuickExitButton } from '../../../shared/components/QuickExitButton'
import { getCourseMarkClass } from '../../course/config/courseThemes'
import type { DashboardData } from '../../dashboard/types'
import type { TextReviewResult } from '../types'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import { findPersonalData } from '../utils/privacyCheck'

const MAX_LENGTH = 3000
const MIN_LENGTH = 20

const STARTERS = [
  { label: '¿Dónde pasó?', text: 'Ocurrió en ' },
  { label: '¿Se repitió?', text: 'Pasó varias veces: ' },
  { label: '¿Cómo te afectó?', text: 'Me hizo sentir ' },
]

const ATTENTION = {
  low: { label: 'Atención baja', level: 1 },
  moderate: { label: 'Atención moderada', level: 2 },
  high: { label: 'Atención alta', level: 3 },
} as const

function Icon({ children, size = 18 }: { children: ReactNode; size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

const LockIcon = ({ size }: { size?: number }) => (
  <Icon size={size}><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></Icon>
)

export function TextReviewPage() {
  const [text, setText] = useState('')
  const [result, setResult] = useState<TextReviewResult | null>(null)
  const [error, setError] = useState('')
  const [loadingLatest, setLoadingLatest] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [needsDiagnostic, setNeedsDiagnostic] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const resultRef = useRef<HTMLElement>(null)
  const justReviewed = useRef(false)
  const [freshResult, setFreshResult] = useState(false)
  const length = text.trim().length
  const ready = length >= MIN_LENGTH
  const personalData = findPersonalData(text)

  useEffect(() => {
    api.get<TextReviewResult | null>('/text-reviews/latest/')
      .then(({ data }) => setResult(data))
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoadingLatest(false))
    // La orientación parte de la evaluación: se avisa antes de que la persona escriba.
    api.get<DashboardData>('/users/dashboard/')
      .then(({ data }) => setNeedsDiagnostic(data?.diagnostic === null))
      .catch(() => undefined)
  }, [])


  useEffect(() => {
    if (!result || !justReviewed.current) return
    justReviewed.current = false
    resultRef.current?.focus({ preventScroll: true })
    // Desde el título: el resultado puede ser más alto que la pantalla.
    resultRef.current?.scrollIntoView?.({ block: 'start' })
  }, [result])

  const addStarter = (starter: string) => {
    setText((current) => {
      const base = current.trimEnd()
      return `${base}${base ? ' ' : ''}${starter}`.slice(0, MAX_LENGTH)
    })
    requestAnimationFrame(() => {
      const field = textareaRef.current
      if (!field) return
      field.focus()
      field.setSelectionRange(field.value.length, field.value.length)
    })
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const response = await api.post<TextReviewResult>('/text-reviews/review/', { text })
      justReviewed.current = true
      setFreshResult(true)
      setResult(response.data)
      setText('')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  const attention = result ? ATTENTION[result.attention_level] ?? ATTENTION.low : null
  const showResult = !loadingLatest && result
  // Al volver se muestra la última orientación: se dice de cuándo es para no confundirla con una nueva.
  const previousDate = result?.created_at && !freshResult
    ? new Date(result.created_at).toLocaleDateString('es-EC', { day: 'numeric', month: 'long' })
    : null

  return (
    <div className="page-wrap text-review-page">
      <header className="page-header">
        <h1>Orientación privada</h1>
        <span className="page-chip"><LockIcon size={14} />El texto no se guarda</span>
        <QuickExitButton className="page-header-end" />
      </header>

      {needsDiagnostic ? (
        <StateNotice
          icon="start"
          title="Primero haz tu evaluación"
          action={<Link className="btn btn-primary" to="/evaluacion">Empezar la evaluación</Link>}
        >
          Son 16 situaciones. Con ellas adaptamos la orientación a ti.
        </StateNotice>
      ) : <>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
          {error.includes('evaluación') && <div><Link to="/evaluacion">Empezar la evaluación</Link></div>}
        </div>
      )}

      <div className="review-layout">
        <section className="review-card review-composer" aria-labelledby="review-form-title">
          <h2 id="review-form-title">¿Qué ocurrió?</h2>
          <div className="review-starters" role="group" aria-label="Ideas para empezar">
            {STARTERS.map((starter) => (
              <button key={starter.label} type="button" onClick={() => addStarter(starter.text)}>
                + {starter.label}
              </button>
            ))}
          </div>
          <form onSubmit={(event) => void submit(event)}>
            <label className="visually-hidden" htmlFor="situation-text">Describe la situación</label>
            <textarea
              ref={textareaRef}
              id="situation-text"
              className="form-control text-review-input"
              value={text}
              minLength={MIN_LENGTH}
              maxLength={MAX_LENGTH}
              required
              rows={6}
              aria-describedby="review-progress review-privacy-warning"
              placeholder="Ejemplo: En el grupo de clase pasó algo que me hizo sentir incómodo…"
              onChange={(event) => setText(event.target.value)}
            />
            <div id="review-privacy-warning" aria-live="polite">
              {personalData.length > 0 && (
                <p className="review-warning" key={personalData.join()}>
                  <span aria-hidden="true">⚠</span>
                  <span><strong>Parece {personalData.length === 1 ? `un ${personalData[0]}` : 'un dato personal'}.</strong> Quítalo para proteger tu privacidad.</span>
                </p>
              )}
            </div>
            <div className="review-footer">
              <span id="review-progress" className="review-count">
                {ready
                  ? `${text.length} / ${MAX_LENGTH}`
                  : `Faltan ${MIN_LENGTH - length} caracteres`}
              </span>
              <button className="btn btn-primary review-submit" type="submit" disabled={submitting || !ready}>
                {submitting ? 'Preparando…' : 'Obtener orientación'}
                {!submitting && <PuzzleIcon name="chevron-right" size={16} />}
              </button>
            </div>
          </form>
        </section>

        <aside className="review-card review-tips" aria-labelledby="review-tips-title">
          <h2 id="review-tips-title">Antes de escribir</h2>
          <ul>
            <li>
              <span className="review-tip-icon"><Icon><circle cx="12" cy="8" r="3" /><path d="M6 21c.5-5 2.5-7 6-7s5.5 2 6 7M4 4l16 16" /></Icon></span>
              <span><strong>Sin nombres</strong>Ni correos, teléfonos o usuarios.</span>
            </li>
            <li>
              <span className="review-tip-icon"><Icon><path d="M4 7h12a4 4 0 0 1 4 4v1M7 4 4 7l3 3" /><path d="M20 17H8a4 4 0 0 1-4-4v-1M17 20l3-3-3-3" /></Icon></span>
              <span><strong>Cuenta si se repite</strong>La repetición cambia la orientación.</span>
            </li>
            <li className="review-tip-sos">
              <span className="review-tip-icon"><Icon><path d="M12 9v4M12 17h.01" /><circle cx="12" cy="12" r="9" /></Icon></span>
              <span><strong>¿Peligro ahora?</strong><a href="tel:911">Llama al 9-1-1</a></span>
            </li>
          </ul>
        </aside>
      </div>

      {showResult && attention && (
        <section
          id="resultado-revision"
          ref={resultRef}
          className={`review-card review-result review-level-${result.attention_level}`}
          aria-labelledby="review-result-title"
          tabIndex={-1}
          key={result.result_id}
        >
          <div className="review-result-head">
            <div className="review-gauge" role="img" aria-label={attention.label}>
              <div className="review-gauge-bar">
                {[1, 2, 3].map((segment) => (
                  <i key={segment}>{segment <= attention.level && <b style={{ animationDelay: `${0.2 + segment * 0.25}s` }} />}</i>
                ))}
              </div>
              <small aria-hidden="true">{attention.label}</small>
            </div>
            <div>
              {previousDate
                ? <small className="review-result-date">Tu última orientación · {previousDate}</small>
                : <span className="visually-hidden">Tu orientación: </span>}
              <h2 id="review-result-title">{result.title}</h2>
              <p>{result.guidance}</p>
            </div>
          </div>

          {result.contexts_considered.length > 0 && (
            <ul className="review-tags" aria-label="Aspectos considerados">
              {result.contexts_considered.map((context, index) => (
                <li key={context} style={{ animationDelay: `${0.4 + index * 0.1}s` }}>{context}</li>
              ))}
            </ul>
          )}

          <h3 className="visually-hidden">Pasos que puedes considerar</h3>
          <ol className="review-recommendations">
            {result.recommendations.map((recommendation, index) => (
              <li key={recommendation} style={{ animationDelay: `${0.15 + index * 0.08}s` }}>
                <span aria-hidden="true">{index + 1}</span>
                {recommendation}
              </li>
            ))}
          </ol>

          <div className="review-actions">
            {result.recommended_unit && (
              <Link
                className={`review-action review-action-course ${getCourseMarkClass(result.recommended_unit.slug)}`}
                to="/curso"
                state={{ unitId: result.recommended_unit.id }}
              >
                <span className="review-action-icon" aria-hidden="true">▶</span>
                <span><strong>{result.recommended_unit.title}</strong><small>Tu curso recomendado</small></span>
              </Link>
            )}
            <Link className="review-action" to="/recursos">
              <span className="review-action-icon"><Icon><path d="M12 3 5 6v5c0 4.6 2.6 8 7 10 4.4-2 7-5.4 7-10V6z" /></Icon></span>
              <span><strong>Recursos</strong><small>Ayuda oficial</small></span>
            </Link>
            <a className="review-action review-action-sos" href="tel:911">
              <span className="review-action-icon"><Icon><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></Icon></span>
              <span><strong>Peligro ahora</strong><small>Llamar 9-1-1</small></span>
            </a>
          </div>

          <p className="review-privacy">Esta orientación no reemplaza a un profesional.</p>
        </section>
      )}
      </>}
    </div>
  )
}
