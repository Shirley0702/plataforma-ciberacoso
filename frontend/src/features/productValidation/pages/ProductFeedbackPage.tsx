import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { api, getErrorMessage } from '../../../shared/api/httpClient'
import { isForbidden } from '../../../shared/api/errorStatus'
import { LoadErrorNotice, StateNotice } from '../../../shared/components/StateNotice'
import { findPersonalData } from '../../textReview/utils/privacyCheck'
import type { ProductFeedback, ProductFeedbackForm } from '../types'


type RatingKey = Exclude<keyof ProductFeedbackForm, 'open_comment' | 'informed_consent'>

const COMMENT_MAX = 1000

function Icon({ children, size = 18 }: { children: ReactNode; size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

const ratingQuestions: Array<{ key: RatingKey; label: string; icon: ReactNode }> = [
  {
    key: 'ease_of_use',
    label: '¿Qué tan fácil fue utilizar la plataforma?',
    icon: <Icon><path d="M5 3l12 7-5 1.5L9.5 17z" /><path d="M12.5 12.5L18 18" /></Icon>,
  },
  {
    key: 'content_clarity',
    label: '¿Qué tan claros fueron los textos y las instrucciones?',
    icon: <Icon><path d="M5 6h14M5 11h14M5 16h9" /></Icon>,
  },
  {
    key: 'educational_usefulness',
    label: '¿Qué tan útil fue el contenido para tu aprendizaje?',
    icon: <Icon><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></Icon>,
  },
  {
    key: 'satisfaction',
    label: '¿Qué tan satisfecho estás con tu experiencia general?',
    icon: <Icon><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></Icon>,
  },
  {
    key: 'accessibility',
    label: '¿Qué tan fácil fue percibir y operar los controles?',
    icon: <Icon><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z" /><circle cx="12" cy="12" r="2.5" /></Icon>,
  },
]

const SCORE_WORDS = ['', 'Muy bajo', 'Bajo', 'Regular', 'Alto', 'Muy alto']
// Boca de cada cara: de triste (1) a muy feliz (5).
const MOUTHS = ['', 'M8 16.5c2.2-2.4 5.8-2.4 8 0', 'M8.5 16c2-1.2 5-1.2 7 0', 'M8.5 15.5h7', 'M8.5 14.5c2 1.4 5 1.4 7 0', 'M8 14c2.2 2.8 5.8 2.8 8 0']

function Face({ score, size = 26 }: { score: number; size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="9.2" />
      <circle cx="9" cy="10" r=".6" fill="currentColor" />
      <circle cx="15" cy="10" r=".6" fill="currentColor" />
      <path d={MOUTHS[score]} />
    </svg>
  )
}

const CheckIcon = ({ size = 14 }: { size?: number }) => <Icon size={size}><path d="M5 12.5l4.2 4.2L19 7" /></Icon>
const LockIcon = () => <Icon size={16}><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></Icon>

const emptyForm: ProductFeedbackForm = {
  ease_of_use: 0,
  content_clarity: 0,
  educational_usefulness: 0,
  satisfaction: 0,
  accessibility: 0,
  open_comment: '',
  informed_consent: false,
}

export function ProductFeedbackPage() {
  const [form, setForm] = useState<ProductFeedbackForm>(emptyForm)
  const [version, setVersion] = useState('')
  const [loading, setLoading] = useState(true)
  const [canEvaluate, setCanEvaluate] = useState(false)
  const [locked, setLocked] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [showMissing, setShowMissing] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const thanksRef = useRef<HTMLDivElement>(null)

  const load = useCallback(() => {
    setError('')
    setLoading(true)
    api.get<ProductFeedback | null>('/product-validation/feedback/')
      .then(({ data }) => {
        setCanEvaluate(true)
        if (!data) return
        setVersion(data.app_version)
        setForm({
          ease_of_use: data.ease_of_use,
          content_clarity: data.content_clarity,
          educational_usefulness: data.educational_usefulness,
          satisfaction: data.satisfaction,
          accessibility: data.accessibility,
          open_comment: data.open_comment,
          informed_consent: data.informed_consent,
        })
      })
      .catch((requestError) => {
        setLocked(isForbidden(requestError))
        setError(getErrorMessage(requestError))
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(load, [load])

  useEffect(() => {
    if (saved) thanksRef.current?.focus()
  }, [saved])

  const answered = ratingQuestions.filter(({ key }) => form[key] > 0).length
  const total = ratingQuestions.length
  const personalData = findPersonalData(form.open_comment)

  const update = <Key extends keyof ProductFeedbackForm>(
    field: Key,
    value: ProductFeedbackForm[Key],
  ) => {
    setForm((current) => ({ ...current, [field]: value }))
    setError('')
    setMessage('')
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const missing = ratingQuestions.find(({ key }) => form[key] < 1)
    if (missing || !form.informed_consent) {
      setShowMissing(true)
      setError('Responde las cinco preguntas y confirma el consentimiento antes de guardar.')
      const target = missing ? `input[name="${missing.key}"]` : '#feedback-consent'
      document.querySelector<HTMLInputElement>(target)?.focus()
      return
    }
    setSubmitting(true)
    setError('')
    setMessage('')
    try {
      const { data } = await api.post<ProductFeedback>('/product-validation/feedback/', form)
      setVersion(data.app_version)
      setMessage('Tu evaluación quedó guardada. Puedes actualizarla mientras se revise esta versión.')
      setSaved(true)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  const remaining = total - answered
  const footerHint = remaining > 0
    ? `${remaining === 1 ? 'Falta 1 pregunta' : `Faltan ${remaining} preguntas`}`
    : form.informed_consent ? 'Todo listo' : 'Falta tu consentimiento'

  return (
    <div className="page-wrap feedback-page">
      <header className="feedback-header">
        <div>
          <span className={`feedback-chip ${canEvaluate ? 'is-done' : ''}`}>
            {canEvaluate && <CheckIcon size={13} />}
            {canEvaluate ? 'Curso completado' : 'Evaluación de la plataforma'}
          </span>
          <h1>Evalúa la plataforma</h1>
          <p>5 preguntas · 1 minuto</p>
        </div>
        {canEvaluate && !saved && (
          <div className="feedback-ring" role="img" aria-label={`${answered} de ${total} preguntas respondidas`}>
            <svg viewBox="0 0 36 36" aria-hidden="true">
              <circle className="feedback-ring-track" cx="18" cy="18" r="15.9155" pathLength="100" />
              <circle
                className={`feedback-ring-fill ${answered === total ? 'is-full' : ''}`}
                cx="18" cy="18" r="15.9155" pathLength="100"
                style={{ strokeDashoffset: 100 - (answered / total) * 100 }}
              />
            </svg>
            <strong>{answered}/{total}</strong>
          </div>
        )}
      </header>

      {loading && <div className="skeleton-block" role="status" aria-label="Cargando encuesta" />}
      {error && canEvaluate && <div className="alert alert-danger feedback-alert" role="alert">{error}</div>}
      {error && !loading && !canEvaluate && (locked ? (
        <StateNotice
          icon="lock"
          title="Primero termina un curso"
          action={<Link className="btn btn-primary" to="/curso" state={{ resume: true }}>Ir a mi curso</Link>}
        >
          Al aprobarlo podrás contarnos qué te pareció.
        </StateNotice>
      ) : <LoadErrorNotice message={error} onRetry={load} />)}

      {!loading && canEvaluate && saved && (
        <section className="feedback-thanks" ref={thanksRef} tabIndex={-1} aria-labelledby="feedback-thanks-title">
          <div className="feedback-burst" aria-hidden="true">
            {Array.from({ length: 10 }, (_, index) => <i key={index} style={{ ['--i' as string]: index }} />)}
            <svg className="feedback-check" viewBox="0 0 52 52">
              <circle cx="26" cy="26" r="24" />
              <path d="M15 27l7.5 7.5L38 19" />
            </svg>
          </div>
          <h2 id="feedback-thanks-title">¡Gracias por tu evaluación!</h2>
          <div className="feedback-saved" role="status">{message}</div>
          <ul className="feedback-summary" aria-label="Tus respuestas">
            {ratingQuestions.map(({ key, label, icon }, index) => (
              <li key={key} style={{ animationDelay: `${0.25 + index * 0.06}s` }} data-score={form[key]}>
                <span className="feedback-summary-icon">{icon}</span>
                <span className="visually-hidden">{label}: </span>
                <span className="feedback-summary-face"><Face score={form[key]} size={20} /></span>
                <small>{SCORE_WORDS[form[key]]}</small>
              </li>
            ))}
          </ul>
          <div className="feedback-thanks-actions">
            <button className="btn feedback-edit" type="button" onClick={() => { setSaved(false); setMessage('') }}>
              Editar respuestas
            </button>
            <Link className="btn btn-primary" to="/inicio">Ir al inicio</Link>
          </div>
        </section>
      )}

      {!loading && canEvaluate && !saved && (
        <form className="feedback-layout" onSubmit={handleSubmit} noValidate>
          <div className="feedback-card">
            {version && <p className="feedback-version">Ya evaluaste la versión {version}. Puedes cambiar tus respuestas.</p>}

            {ratingQuestions.map(({ key, label, icon }, index) => {
              const value = form[key]
              const isMissing = showMissing && value < 1
              return (
                <fieldset
                  className={`feedback-question ${value ? 'is-answered' : ''} ${isMissing ? 'is-missing' : ''}`}
                  key={key}
                  style={{ animationDelay: `${0.08 + index * 0.06}s` }}
                >
                  <legend className="visually-hidden">{label}</legend>
                  <div className="feedback-question-text" aria-hidden="true">
                    <span className="feedback-question-icon">{icon}</span>
                    <span className="feedback-question-badge">{value ? <CheckIcon size={12} /> : index + 1}</span>
                    <strong>{label}</strong>
                  </div>
                  <div className="feedback-scale-wrap">
                    <div className="feedback-scale">
                      {[1, 2, 3, 4, 5].map((score) => (
                        <label className={`feedback-face score-${score} ${value === score ? 'selected' : ''}`} key={score} title={SCORE_WORDS[score]}>
                          <input
                            type="radio"
                            name={key}
                            value={score}
                            checked={value === score}
                            onChange={() => update(key, score)}
                            aria-label={`${label}: ${score} de 5`}
                            required
                          />
                          <span className="feedback-face-icon"><Face score={score} /></span>
                          <small aria-hidden="true">{score}</small>
                        </label>
                      ))}
                    </div>
                    <span className="feedback-score-word" aria-hidden="true" key={value}>
                      {SCORE_WORDS[value]}
                    </span>
                  </div>
                </fieldset>
              )
            })}

            <div className="feedback-comment">
              <div className="feedback-comment-head">
                <label className="form-label" htmlFor="feedback-comment">Comentario <span>(opcional)</span></label>
                <small className="feedback-count" aria-hidden="true">{form.open_comment.length}/{COMMENT_MAX}</small>
              </div>
              <textarea
                className="form-control"
                id="feedback-comment"
                rows={3}
                maxLength={COMMENT_MAX}
                placeholder="¿Qué mejorarías?"
                value={form.open_comment}
                onChange={(event) => update('open_comment', event.target.value)}
                aria-describedby="comment-help"
              />
              <div className="form-text" id="comment-help">Sin nombres, correos ni mensajes privados.</div>
              {personalData.length > 0 && (
                <p className="feedback-warning" role="status">
                  Parece que escribiste {personalData.join(', ')}. Bórralo antes de guardar.
                </p>
              )}
            </div>

            <label className={`feedback-consent ${form.informed_consent ? 'is-on' : ''} ${showMissing && !form.informed_consent ? 'is-missing' : ''}`} htmlFor="feedback-consent">
              <input
                id="feedback-consent"
                type="checkbox"
                role="switch"
                checked={form.informed_consent}
                onChange={(event) => update('informed_consent', event.target.checked)}
                required
              />
              <span className="feedback-switch" aria-hidden="true"><i /></span>
              <span>Acepto que estas respuestas se utilicen para evaluar y mejorar CiberSegura.</span>
            </label>

            <div className="feedback-footer">
              <div className="feedback-progress" aria-hidden="true">
                <span style={{ transform: `scaleX(${answered / total})` }} />
              </div>
              <span className="feedback-hint">{footerHint}</span>
              <button className="btn btn-primary feedback-submit" type="submit" disabled={submitting}>
                {submitting ? 'Guardando…' : 'Guardar Evaluación'}
              </button>
            </div>
          </div>

          <aside className="feedback-aside" aria-label="Privacidad">
            <div className="feedback-aside-card">
              <span className="feedback-aside-icon"><LockIcon /></span>
              <h2>Tu respuesta es confidencial</h2>
              <ul>
                <li><CheckIcon /> Se analiza de forma agrupada</li>
                <li><CheckIcon /> Solo sobre la plataforma</li>
                <li><CheckIcon /> Puedes editarla después</li>
              </ul>
            </div>
          </aside>
        </form>
      )}
    </div>
  )
}
