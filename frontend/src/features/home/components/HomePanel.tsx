import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import { getCourseMarkClass } from '../../course/config/courseThemes'
import type { CourseUnit } from '../../course/types'
import type { DashboardData } from '../../dashboard/types'
import { summarizeHome, type HomeCourseCard, type HomeModule } from '../utils/homeSummary'

const FINISHED_SCENE = '/assets/course-videos/narrative/pieces/inicio/grupo.webp'

const delay = (ms: number) => ({ '--enter-delay': `${ms}ms` }) as CSSProperties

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
        {badge && <span className="home-course-badge"><PuzzleIcon name={badge} size={14} /></span>}
      </div>
      <div className="home-course-body">
        <h3>{card.title}</h3>
        <span className="home-bar" aria-hidden="true"><span style={{ width: `${card.percentage}%` }} /></span>
        <small>{courseStatus(card)}</small>
      </div>
    </>
  )
  return (
    <li className={getCourseMarkClass(card.slug)}>
      {card.unlocked
        ? <Link className="home-course" to="/curso" state={{ unitId: card.id }}>{content}</Link>
        : <div className="home-course locked">{content}</div>}
    </li>
  )
}

function FocusCard({ dimensions }: { dimensions: NonNullable<DashboardData['diagnostic']>['dimension_profile'] }) {
  return (
    <section className="home-card home-focus home-enter" style={delay(100)} aria-labelledby="home-focus-title">
      <div className="home-focus-header">
        <h2 id="home-focus-title">Dónde enfocarte</h2>
        <Link to="/evaluacion">Repetir evaluación</Link>
      </div>
      <ul>
        {dimensions.map((dimension) => {
          const priority = `Prioridad ${dimension.priority}`
          return (
            <li className={getCourseMarkClass(dimension.slug)} key={dimension.unit_id}>
              <div><strong>{dimension.title}</strong><small>{priority}</small></div>
              <div
                className="home-bar"
                role="progressbar"
                aria-label={`${dimension.title}: ${priority}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={dimension.percentage}
              >
                <span style={{ width: `${dimension.percentage}%` }} />
              </div>
            </li>
          )
        })}
      </ul>
      <small>Orientativo, no es un diagnóstico.</small>
    </section>
  )
}

const MODULE_STATES = { done: 'Completada', current: 'Sigue ahora', pending: 'Pendiente' }

function ModuleStrip({ module }: { module: HomeModule }) {
  return (
    <section className="home-card home-module home-enter" style={delay(180)} aria-labelledby="home-module-title">
      <h2 id="home-module-title">Módulo {module.number}</h2>
      <ol>
        {module.items.map((item) => (
          <li className={item.state} key={item.id}>
            <span className="home-module-image">
              {item.image && <img src={item.image} alt="" loading="lazy" />}
              {item.state === 'done' && <span><PuzzleIcon name="check" size={18} /></span>}
            </span>
            <span className="home-module-title">
              {item.title}<span className="visually-hidden">. {MODULE_STATES[item.state]}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

interface HomePanelProps {
  diagnostic: NonNullable<DashboardData['diagnostic']>
  units: CourseUnit[]
}

/** Inicio después de la evaluación: qué sigue, dónde enfocarse y los cursos asignados. */
export function HomePanel({ diagnostic, units }: HomePanelProps) {
  const { cards, current, next, module } = summarizeHome(units)
  const finished = cards.length > 0 && cards.every((card) => card.certified)
  // El perfil mide todos los temas; solo tienen prioridad los de los cursos asignados.
  const dimensions = (diagnostic.dimension_profile ?? [])
    .filter((dimension) => dimension.priority !== null)
    .sort((first, second) => second.percentage - first.percentage)

  return (
    <>
      {finished ? (
        <section className="home-scene home-scene-group home-enter" aria-labelledby="home-next-title">
          <div className="home-scene-art" aria-hidden="true"><img src={FINISHED_SCENE} alt="" /></div>
          <div className="home-scene-copy">
            <h2 id="home-next-title">¡Ruta completa!</h2>
            <p className="home-scene-facts">Cuéntanos qué te pareció.</p>
            <div className="home-actions">
              <Link className="btn btn-primary" to="/evaluar-plataforma">
                Evaluar la plataforma <PuzzleIcon name="chevron-right" size={16} />
              </Link>
              <Link className="btn btn-outline-light" to="/curso">Ver certificados</Link>
            </div>
          </div>
        </section>
      ) : (
        <div className="home-row">
          <section className={`home-card home-next home-enter ${getCourseMarkClass(current?.slug)}`} aria-labelledby="home-next-title">
            <div className="home-next-art" aria-hidden="true">{next?.image && <img src={next.image} alt="" />}</div>
            <div className="home-next-copy">
              {current && <span className="home-next-course">{current.title}</span>}
              <h2 id="home-next-title">{next?.title ?? 'Tu ruta está lista'}</h2>
              {next && <p className="home-next-facts">{next.detail}</p>}
              {current && (
                <div className="home-steps" aria-hidden="true">
                  {Array.from({ length: current.total }, (_, index) => (
                    <span className={index < current.completed ? 'done' : ''} key={index} />
                  ))}
                </div>
              )}
              <div className="home-actions">
                <Link className="btn btn-primary" to="/curso">
                  {current?.completed ? 'Continuar' : 'Empezar'} <PuzzleIcon name="chevron-right" size={16} />
                </Link>
              </div>
            </div>
          </section>
          {dimensions.length > 0 && <FocusCard dimensions={dimensions} />}
        </div>
      )}
      {module && <ModuleStrip module={module} />}
      {cards.length > 0 && (
        <section className="home-section home-enter" style={delay(260)} aria-labelledby="home-courses-title">
          <h2 id="home-courses-title">Tus cursos</h2>
          <ul className="home-courses">
            {cards.map((card) => <CourseCard card={card} key={card.id} />)}
          </ul>
        </section>
      )}
      {finished && dimensions.length > 0 && <FocusCard dimensions={dimensions} />}
    </>
  )
}
