import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { api, getErrorMessage } from '../../../shared/api/httpClient'
import { LoadErrorNotice } from '../../../shared/components/StateNotice'
import { LoadingScreen } from '../../../shared/components/LoadingScreen'
import { useAuth } from '../../auth/context/AuthContext'
import type { DashboardData } from '../../dashboard/types'
import type { CourseUnit } from '../../course/types'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import { getCourseMarkClass } from '../../course/config/courseThemes'
import { useCountUp } from '../hooks/useCountUp'
import { summarizeHome } from '../utils/homeSummary'

function StatTile({ icon, value, suffix = '', label, tone, delay }: {
  icon: string
  value: number
  suffix?: string
  label: string
  tone: string
  delay: number
}) {
  const shown = useCountUp(value)
  return (
    <div className={`home-stat home-stat-${tone} home-enter`} style={{ '--enter-delay': `${delay}ms` } as CSSProperties}>
      <span className="home-stat-icon"><PuzzleIcon name={icon} size={22} /></span>
      <div>
        <strong>{shown}{suffix}</strong>
        <span>{label}</span>
      </div>
    </div>
  )
}

export function HomePage() {
  const { user } = useAuth()
  const [dashboard, setDashboard] = useState<DashboardData | null>(null)
  const [units, setUnits] = useState<CourseUnit[]>([])
  const [error, setError] = useState('')

  const load = useCallback(() => {
    setError('')
    api.get<DashboardData>('/users/dashboard/')
      .then(({ data }) => setDashboard(data))
      .catch((requestError) => setError(getErrorMessage(requestError)))
  }, [])

  useEffect(load, [load])

  useEffect(() => {
    if (!dashboard?.diagnostic) return
    api.get<CourseUnit[]>('/courses/units/')
      .then(({ data }) => setUnits(Array.isArray(data) ? data : []))
      .catch(() => setUnits([]))
  }, [dashboard?.diagnostic])

  if (!dashboard && !error) return <LoadingScreen label="Preparando tu bienvenida…" />

  // Sin datos no se sabe cuánto avanzó: no se le pide empezar de nuevo.
  if (!dashboard) return (
    <div className="page-wrap">
      <h1 className="visually-hidden">Inicio</h1>
      <LoadErrorNotice message={error} onRetry={load} />
    </div>
  )

  const hasDiagnostic = Boolean(dashboard.diagnostic)
  const summary = summarizeHome(units)
  const current = summary.current
  const finished = summary.cards.length > 0 && summary.certificates === summary.cards.length
  const ringStyle = { '--home-ring-value': `${current?.percentage ?? 0}` } as CSSProperties
  const routeFill = !hasDiagnostic ? 0 : current ? 50 + current.percentage / 2 : 50

  return (
    <div className="page-wrap home-page">
      <header className="home-hero home-enter">
        <div className="home-hero-copy">
          <h1>
            <span className="home-hero-greeting">{finished ? '¡Ruta completa!' : hasDiagnostic ? 'Hola de nuevo' : 'Hola'}</span>
            {user?.full_name}
          </h1>
          <p>{finished ? 'Tienes todos tus certificados. Cuéntanos qué te pareció.' : hasDiagnostic ? 'Sigue donde lo dejaste.' : 'Empieza con una evaluación corta y privada.'}</p>
          {summary.next && (
            <div className="home-next">
              <span className="home-next-icon"><PuzzleIcon name={summary.next.icon} size={22} /></span>
              <div>
                <strong>{summary.next.title}</strong>
                <span>{summary.next.detail}</span>
              </div>
            </div>
          )}
          <div className="home-hero-actions">
            {finished ? (
              <>
                <Link className="btn btn-primary home-continue" to="/evaluar-plataforma">
                  Evaluar la plataforma <PuzzleIcon name="chevron-right" size={16} />
                </Link>
                <Link className="btn btn-outline-light" to="/curso">Ver certificados</Link>
              </>
            ) : hasDiagnostic ? (
              <>
                <Link className="btn btn-primary home-continue" to="/curso" state={{ resume: true }}>
                  Continuar <PuzzleIcon name="chevron-right" size={16} />
                </Link>
                <Link className="btn btn-outline-light" to="/panel">Ver mi ruta</Link>
              </>
            ) : (
              <Link className="btn btn-primary home-continue" to="/evaluacion">
                Comenzar mi evaluación <PuzzleIcon name="chevron-right" size={16} />
              </Link>
            )}
          </div>
        </div>
        <div className="home-hero-art" aria-hidden="true">
          {current?.poster
            ? <img src={current.poster} alt="" />
            : <span className="home-hero-mark">CS</span>}
          {current && (
            <div className="home-ring" style={ringStyle}>
              <svg viewBox="0 0 100 100">
                <circle className="home-ring-track" cx="50" cy="50" r="42" />
                <circle className="home-ring-value" cx="50" cy="50" r="42" pathLength="100" />
              </svg>
              <div><strong>{current.percentage}%</strong><span>curso</span></div>
            </div>
          )}
        </div>
      </header>

      {hasDiagnostic && summary.cards.length > 0 && (
        <section className="home-stats" aria-label="Tus logros">
          <StatTile icon="check" tone="primary" value={summary.completedActivities} label="actividades hechas" delay={80} />
          <StatTile icon="clock" tone="accent" value={summary.minutes} suffix=" min" label="de aprendizaje" delay={160} />
          <StatTile icon="award" tone="warm" value={summary.certificates} suffix={` de ${summary.cards.length}`} label="certificados" delay={240} />
        </section>
      )}

      <section className="home-section home-enter" style={{ '--enter-delay': '200ms' } as CSSProperties} aria-labelledby="home-route-title">
        <h2 id="home-route-title">Tu ruta</h2>
        <ol className="home-route" style={{ '--route-fill': routeFill } as CSSProperties}>
          <li className={hasDiagnostic ? 'done' : 'current'}>
            <span className="home-route-dot">{hasDiagnostic ? <PuzzleIcon name="check" size={16} /> : 1}</span>
            <strong>Evaluación</strong>
            <small>{hasDiagnostic ? 'Hecha' : 'Pendiente'}</small>
          </li>
          <li className={hasDiagnostic ? 'done' : ''}>
            <span className="home-route-dot">{hasDiagnostic ? <PuzzleIcon name="check" size={16} /> : 2}</span>
            <strong>Ruta personalizada</strong>
            <small>{hasDiagnostic ? `${summary.cards.length || dashboard.diagnostic?.recommended_units.length || 0} cursos` : 'Después de evaluar'}</small>
          </li>
          <li className={hasDiagnostic ? (finished ? 'done' : 'current') : ''}>
            <span className="home-route-dot">{finished ? <PuzzleIcon name="check" size={16} /> : 3}</span>
            <strong>Cursos</strong>
            <small>{finished ? 'Completados' : hasDiagnostic && current ? `En curso · ${current.percentage}%` : 'Con video y puzzles'}</small>
          </li>
        </ol>
      </section>

      {summary.cards.length > 0 && (
        <section className="home-section home-enter" style={{ '--enter-delay': '280ms' } as CSSProperties} aria-labelledby="home-courses-title">
          <div className="home-section-heading">
            <h2 id="home-courses-title">Tus cursos</h2>
            <Link to="/curso">Ver todos <PuzzleIcon name="chevron-right" size={14} /></Link>
          </div>
          <ul className="home-courses">
            {summary.cards.map((card) => (
              <li className={`home-course ${getCourseMarkClass(card.slug)} ${card.unlocked ? '' : 'locked'}`} key={card.id}>
                <div className="home-course-image">
                  {card.poster && <img src={card.poster} alt="" loading="lazy" />}
                  <span className="home-course-tag">
                    {!card.unlocked && <PuzzleIcon name="lock" size={12} />}
                    {card.certified && <PuzzleIcon name="check" size={12} />}
                    Curso {card.number}
                  </span>
                </div>
                <div className="home-course-body">
                  <h3>{card.title}</h3>
                  <div
                    className="home-course-bar"
                    role="progressbar"
                    aria-label={`Avance de ${card.title}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={card.percentage}
                  >
                    <span style={{ width: `${card.percentage}%` }} />
                  </div>
                  <small>
                    {card.unlocked
                      ? <><span>{card.completed} de {card.total}</span><span>{card.percentage}%</span></>
                      : <span>Se abre al terminar el curso {card.number - 1}</span>}
                  </small>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="home-strips home-enter" style={{ '--enter-delay': '340ms' } as CSSProperties}>
        {!user?.birth_date && (
          <aside className="home-strip home-strip-profile" aria-label="Perfil pendiente">
            <strong>Completa tu perfil</strong>
            <span>Falta tu fecha de nacimiento</span>
            <Link to="/mi-cuenta">Completar <PuzzleIcon name="chevron-right" size={14} /></Link>
          </aside>
        )}
        <aside className="home-strip home-strip-emergency" aria-label="Emergencias">
          <strong>¿Peligro inmediato?</strong>
          <a href="tel:911">Llamar 9-1-1</a>
        </aside>
      </div>
    </div>
  )
}
