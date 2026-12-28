import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'

const SCENE = '/assets/course-videos/narrative/pieces/inicio/camino.webp'

/** Los cuatro faroles de la escena, uno por cada parte de la evaluación (posición en % de la imagen). */
const STOPS = [
  { lamp: [44.8, 66.4], number: [44.8, 85.2] },
  { lamp: [54.7, 64.7], number: [54.7, 78.1] },
  { lamp: [74, 68.8], number: [74, 85.8] },
  { lamp: [76.6, 64.1], number: [76.6, 75.1] },
]

const position = ([left, top]: number[], index: number) => (
  { left: `${left}%`, top: `${top}%`, '--stop-delay': `${700 + index * 450}ms` }
) as CSSProperties

/** Inicio antes de la evaluación: no nombra ni ilustra ningún curso. */
export function HomeWelcome() {
  return (
    <section className="home-scene home-scene-path home-enter" aria-labelledby="home-welcome-title">
      <div className="home-scene-art" aria-hidden="true">
        <img src={SCENE} alt="" />
        {STOPS.map((stop, index) => (
          <div key={index}>
            <span className="home-lamp" style={position(stop.lamp, index)} />
            <span className="home-stop" style={position(stop.number, index)}>{index + 1}</span>
          </div>
        ))}
        <span className="home-goal" style={{ left: '84.1%', top: '35.5%' }}><PuzzleIcon name="spark" size={17} /> Tu ruta</span>
      </div>
      <div className="home-scene-copy">
        <h2 id="home-welcome-title">Descubre tu ruta frente al ciberacoso</h2>
        <p className="home-scene-facts">
          <span>18 situaciones en 4 partes</span>
          <span><PuzzleIcon name="lock" size={15} /> Privada</span>
        </p>
        <div className="home-actions">
          <Link className="btn btn-primary" to="/evaluacion">
            Empezar la evaluación <PuzzleIcon name="chevron-right" size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
