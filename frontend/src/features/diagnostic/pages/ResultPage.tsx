import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { api, getErrorMessage } from '../../../shared/api/httpClient'
import { LoadErrorNotice, StateNotice } from '../../../shared/components/StateNotice'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import { PreparationChart } from '../components/PreparationChart'
import { DIMENSION_ICONS } from '../config'
import type { DiagnosticResult, PreparationLevel } from '../types'

const LEVEL_MESSAGES: Record<PreparationLevel, string> = {
  high: 'Sabes reconocer el ciberacoso y protegerte.',
  medium: 'Tienes buenas bases. Refuerza lo que falta.',
  initial: 'Es un buen momento para empezar a prepararte.',
}

const ACTIONS = {
  course: { to: '/curso', label: 'Ir a mi curso' },
  guidance: { to: '/orientacion-privada', label: 'Revisar un mensaje' },
  resources: { to: '/recursos', label: 'Ver recursos' },
}

const LEVEL_STEPS: Record<PreparationLevel, number> = { initial: 1, medium: 2, high: 3 }

export function ResultPage() {
  const [result, setResult] = useState<DiagnosticResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(() => {
    setError('')
    setLoading(true)
    api.get<DiagnosticResult | null>('/diagnostics/result/')
      .then(({ data }) => setResult(data))
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false))
  }, [])

  useEffect(load, [load])

  const preparation = result?.preparation

  return (
    <div className="page-wrap result-page">
      <header className="page-header">
        <h1>Tu resultado</h1>
        <span className="page-chip"><PuzzleIcon name="lock" size={14} /> Orientativo · no es un diagnóstico</span>
        {preparation && (
          <Link className="btn btn-primary page-header-end" to="/inicio">
            Ver mi ruta <PuzzleIcon name="chevron-right" size={16} />
          </Link>
        )}
      </header>

      {loading && <div className="skeleton-block" role="status" aria-label="Cargando tu resultado" />}
      {error && !loading && <LoadErrorNotice message={error} onRetry={load} />}
      {!loading && !error && !preparation && (
        <StateNotice
          icon="start"
          title={result ? 'La evaluación cambió' : 'Aún no tienes un resultado'}
          action={<Link className="btn btn-primary" to="/evaluacion">{result ? 'Hacer la evaluación nueva' : 'Empezar la evaluación'}</Link>}
        >
          {result ? 'Respóndela otra vez para ver tu nivel.' : 'Responde la evaluación para conocer tu nivel.'}
        </StateNotice>
      )}

      {!loading && preparation && (
        <>
          <section className="result-card result-main" aria-labelledby="result-level">
            <PreparationChart preparation={preparation} />
            <div className="result-copy">
              <p className="result-kicker">Tu preparación frente al ciberacoso</p>
              <h2 id="result-level">Nivel {preparation.level_label.toLowerCase()}</h2>
              <p className="result-message">{LEVEL_MESSAGES[preparation.level]}</p>
              <ul className="result-dimensions" aria-label="Nivel en cada tema">
                {preparation.dimensions.map((dimension, index) => (
                  <li className={`level-${dimension.level}`} style={{ '--row-delay': `${250 + index * 80}ms` } as CSSProperties} key={dimension.key}>
                    <span className="result-dimension-icon" aria-hidden="true">
                      <PuzzleIcon name={DIMENSION_ICONS[dimension.key] ?? 'observe'} size={18} />
                    </span>
                    <strong>{dimension.label}</strong>
                    <span className="result-steps" aria-hidden="true">
                      {[1, 2, 3].map((step) => <i className={step <= LEVEL_STEPS[dimension.level] ? 'on' : ''} key={step} />)}
                    </span>
                    <span className="result-dimension-level">{dimension.level_label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {preparation.recommendations.length > 0 && (
            <section aria-labelledby="result-next">
              <h2 id="result-next">Qué reforzar primero</h2>
              <ol className="result-recommendations">
                {preparation.recommendations.map((item, index) => (
                  <li className="result-card" style={{ '--row-delay': `${500 + index * 110}ms` } as CSSProperties} key={item.key}>
                    <span className="result-recommendation-icon" aria-hidden="true">
                      <PuzzleIcon name={DIMENSION_ICONS[item.key] ?? 'observe'} size={24} />
                    </span>
                    <div>
                      <h3>{item.label}</h3>
                      <p>{item.text}</p>
                      <Link to={ACTIONS[item.action].to} aria-label={`${ACTIONS[item.action].label}: ${item.label}`}>
                        {ACTIONS[item.action].label} <PuzzleIcon name="chevron-right" size={14} />
                      </Link>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </>
      )}
    </div>
  )
}
