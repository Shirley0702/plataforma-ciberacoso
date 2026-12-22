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
import { summarizeHome, type HomeCourseCard } from '../utils/homeSummary'

const WELCOME_IMAGE = '/assets/course-videos/narrative/posters/diversidad-derechos-narrativo.jpg'

function courseStatus(card: HomeCourseCard) {
  if (card.certified) return 'Certificado listo'
  if (!card.unlocked) return `Después del curso ${card.number - 1}`
  return `${card.completed} de ${card.total}`
}

function CourseCard({ card }: { card: HomeCourseCard }) {
  const badge = card.certified ? 'check' : card.unlocked ? null : 'lock'
  const content = (
    <>
      <div className="home-course-image">
        {card.poster && <img src={card.poster} alt="" loading="lazy" />}
        {badge && <span className="home-course-badge"><PuzzleIcon name={badge} size={15} /></span>}
      </div>
      <div className="home-course-body">
        <h3>{card.title}</h3>
        <span className="home-course-bar" aria-hidden="true"><span style={{ width: `${card.percentage}%` }} /></span>
        <small>{courseStatus(card)}</small>
      </div>
    </>
  )
  return (
    <li className={getCourseMarkClass(card.slug)}>
      {card.unlocked
        ? <Link className="home-course" to="/curso" state={{ resume: true, unitId: card.id }}>{content}</Link>
        : <div className="home-course locked">{content}</div>}
    </li>
  )
}

export function HomePage() {
  const { user } = useAuth()
  const [dashboard, setDashboard] = useState<DashboardData | null>(null)
  const [units, setUnits] = useState<CourseUnit[]>([])
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setError('')
    try {
      const { data } = await api.get<DashboardData>('/users/dashboard/')
      if (data.diagnostic) {
        const response = await api.get<CourseUnit[]>('/courses/units/')
        setUnits(response.data)
      }
      setDashboard(data)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    }
  }, [])

  useEffect(() => { void load() }, [load])

  if (!dashboard && !error) return <LoadingScreen label="Preparando tu bienvenida…" />

  // Sin datos no se sabe cuánto avanzó: no se le pide empezar de nuevo.
  if (!dashboard) return (
    <div className="page-wrap">
      <h1 className="visually-hidden">Inicio</h1>
      <LoadErrorNotice message={error} onRetry={() => void load()} />
    </div>
  )

  const hasDiagnostic = Boolean(dashboard.diagnostic)
  const { cards, current, next } = summarizeHome(units)
  const finished = cards.length > 0 && cards.every((card) => card.certified)
  const firstName = user?.full_name?.trim().split(/\s+/)[0]

  return (
    <div className="page-wrap home-page">
      <header className="home-top">
        <h1>{firstName ? `Hola, ${firstName}` : 'Hola'}</h1>
        <a className="home-emergency" href="tel:911"><PuzzleIcon name="phone" size={16} /> Peligro: 9-1-1</a>
      </header>

      <section className={`home-hero home-enter ${getCourseMarkClass(current?.slug)}`} aria-labelledby="home-hero-title">
        <div>
          {finished ? (
            <>
              <h2 id="home-hero-title">¡Ruta completa!</h2>
              <p>Cuéntanos qué te pareció.</p>
            </>
          ) : hasDiagnostic ? (
            <>
              {current && <span className="home-hero-course">{current.title}</span>}
              <h2 id="home-hero-title">{next?.title ?? 'Tu ruta está lista'}</h2>
              {next && <p>{next.detail}</p>}
            </>
          ) : (
            <>
              <h2 id="home-hero-title">Descubre tu ruta</h2>
              <p>Una evaluación corta y privada.</p>
            </>
          )}
          <div className="home-hero-actions">
            {finished ? (
              <>
                <Link className="btn btn-primary" to="/evaluar-plataforma">
                  Evaluar la plataforma <PuzzleIcon name="chevron-right" size={16} />
                </Link>
                <Link className="btn btn-outline-light" to="/curso">Ver certificados</Link>
              </>
            ) : hasDiagnostic ? (
              <Link className="btn btn-primary" to="/curso" state={{ resume: true }}>
                {current?.completed ? 'Continuar' : 'Empezar'} <PuzzleIcon name="chevron-right" size={16} />
              </Link>
            ) : (
              <Link className="btn btn-primary" to="/evaluacion">
                Comenzar mi evaluación <PuzzleIcon name="chevron-right" size={16} />
              </Link>
            )}
          </div>
        </div>
        <div className="home-hero-art" aria-hidden="true">
          <img src={next?.image ?? WELCOME_IMAGE} alt="" />
          {current && !finished && current.percentage > 0 && (
            <div className="home-ring" style={{ '--home-ring-value': `${current.percentage}` } as CSSProperties}>
              <svg viewBox="0 0 100 100">
                <circle className="home-ring-track" cx="50" cy="50" r="42" />
                <circle className="home-ring-value" cx="50" cy="50" r="42" pathLength="100" />
              </svg>
              <strong>{current.percentage}%</strong>
            </div>
          )}
        </div>
      </section>

      {cards.length > 0 ? (
        <section className="home-section home-enter" style={{ '--enter-delay': '140ms' } as CSSProperties} aria-labelledby="home-courses-title">
          <h2 id="home-courses-title">Tus cursos</h2>
          <ul className="home-courses">
            {cards.map((card) => <CourseCard card={card} key={card.id} />)}
          </ul>
        </section>
      ) : !hasDiagnostic && (
        <section className="home-section home-enter" style={{ '--enter-delay': '140ms' } as CSSProperties} aria-labelledby="home-route-title">
          <h2 id="home-route-title">Tu ruta</h2>
          <ol className="home-route">
            <li className="current"><span className="home-route-dot">1</span><strong>Evaluación</strong></li>
            <li><span className="home-route-dot">2</span><strong>Ruta personalizada</strong></li>
            <li><span className="home-route-dot">3</span><strong>Cursos</strong></li>
          </ol>
        </section>
      )}
    </div>
  )
}
