import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import { getCourseMarkClass } from '../../course/config/courseThemes'
import type { CourseUnit } from '../../course/types'
import { summarizeHome, type HomeCourseCard } from '../utils/homeSummary'

const SCENE = '/assets/course-videos/narrative/pieces/inicio/ruta.webp'

/** El camino dibujado en la escena, de 1920 × 1080 (RUTA en tools/course_videos/stage/pieces.js). */
const ROAD = 'M-120,890C120,890 220,740 460,740S760,870 960,840S1230,700 1430,740S1691,740 1691,585'

/** Lugar de cada parada sobre el camino, en % de la escena, según cuántos cursos hay. */
const STOPS: Record<number, [number, number][]> = {
  1: [[29.2, 69.3]],
  2: [[29.2, 69.3], [65.6, 68.8]],
  3: [[20.8, 68.8], [46.9, 78.2], [72.9, 68]],
  4: [[13.5, 72], [35.9, 72.8], [58.3, 73.6], [79.7, 69.8]],
  5: [[11.5, 73.4], [28.6, 69.1], [45.8, 78.1], [63, 70.2], [80.2, 69.8]],
}

function courseStatus(card: HomeCourseCard) {
  if (card.certified) return 'Certificado listo'
  if (!card.unlocked) return `Después del curso ${card.number - 1}`
  if (card.completed === card.total - 1) return 'Falta la evaluación final'
  return card.completed ? `${card.completed} de ${card.total} pasos` : 'Empieza aquí'
}

function CourseStop({ card, current, place }: { card: HomeCourseCard; current: boolean; place: [number, number] }) {
  const badge = card.certified ? 'check' : card.unlocked ? null : 'lock'
  const content = (
    <>
      <span className="home-course-ring">
        {card.poster && <img src={card.poster} alt="" />}
        {badge && <span><PuzzleIcon name={badge} size={22} /></span>}
      </span>
      <span className="home-course-tag">
        <strong>{card.title}</strong>
        <small>{courseStatus(card)}</small>
      </span>
    </>
  )
  const style = {
    '--stop-x': `${place[0]}%`,
    '--stop-y': `${place[1]}%`,
    '--stop-progress': `${card.certified ? 100 : card.percentage}%`,
    '--stop-delay': `${400 + card.number * 220}ms`,
  } as CSSProperties
  return (
    <li className={`home-course ${getCourseMarkClass(card.slug)}${current ? ' current' : ''}${card.unlocked ? '' : ' locked'}`} style={style}>
      {card.unlocked
        ? <Link to="/curso" state={{ unitId: card.id }}>{content}</Link>
        : <div>{content}</div>}
    </li>
  )
}

/** Inicio después de la evaluación: el mismo camino, con los cursos asignados como paradas. */
export function HomePanel({ units }: { units: CourseUnit[] }) {
  const { cards, current, next } = summarizeHome(units)
  const finished = cards.length > 0 && !current
  const places = STOPS[Math.min(Math.max(cards.length, 1), 5)]
  const reached = finished ? 100 : places[cards.findIndex((card) => card === current)]?.[0] ?? 0

  return (
    <section className="home-scene home-route home-enter" aria-labelledby="home-next-title">
      <div className="home-scene-copy">
        {finished ? (
          <>
            <h2 id="home-next-title">¡Ruta completa!</h2>
            <p className="home-scene-facts">Cuéntanos qué te pareció.</p>
            <div className="home-actions">
              <Link className="btn btn-primary" to="/evaluar-plataforma">
                Evaluar la plataforma <PuzzleIcon name="chevron-right" size={16} />
              </Link>
              <Link className="btn btn-outline-light" to="/curso">{cards.length === 1 ? 'Ver certificado' : 'Ver certificados'}</Link>
            </div>
          </>
        ) : (
          <>
            <p className="home-route-label">Sigue ahora</p>
            <h2 id="home-next-title">{next?.title ?? 'Tu ruta está lista'}</h2>
            {current && (
              <p className="home-scene-facts">
                <span>{current.title}</span>
                {next?.minutes && <span>{next.minutes} min</span>}
              </p>
            )}
            <div className="home-actions">
              <Link className="btn btn-primary" to="/curso">
                {current?.completed ? 'Continuar' : 'Empezar'} <PuzzleIcon name="chevron-right" size={16} />
              </Link>
            </div>
          </>
        )}
      </div>
      <div className="home-scene-art">
        <img className="home-route-scene" src={SCENE} alt="" />
        <svg
          className="home-route-trail"
          viewBox="0 0 1920 1080"
          style={{ '--trail-end': `${100 - reached}%` } as CSSProperties}
          aria-hidden="true"
        >
          <path d={ROAD} />
        </svg>
        <ol className="home-courses" aria-label="Tus cursos">
          {cards.slice(0, places.length).map((card, index) => (
            <CourseStop card={card} current={card === current} place={places[index]} key={card.id} />
          ))}
        </ol>
      </div>
    </section>
  )
}
