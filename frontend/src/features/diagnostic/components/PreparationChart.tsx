import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import { DIMENSION_ICONS } from '../config'
import type { Preparation } from '../types'

const SIZE = 340
const CENTER = SIZE / 2
const RADIUS = 112
const ICON_RADIUS = 144
/** El área nunca se cierra en un punto: con 0 % también se ve la forma. */
const MINIMUM_SHARE = 0.08

function pointAt(index: number, total: number, radius: number) {
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2
  return [CENTER + Math.cos(angle) * radius, CENTER + Math.sin(angle) * radius] as const
}

const polygon = (total: number, radiusOf: (index: number) => number) => (
  Array.from({ length: total }, (_, index) => pointAt(index, total, radiusOf(index)).map((value) => value.toFixed(1)).join(',')).join(' ')
)

/** Forma del resultado: cada punta es una dimensión. La lista de al lado da los mismos datos en texto. */
export function PreparationChart({ preparation }: { preparation: Preparation }) {
  const { dimensions } = preparation
  const total = dimensions.length
  const radiusOf = (index: number) => RADIUS * Math.max(dimensions[index].percentage / 100, MINIMUM_SHARE)

  return (
    <div className="preparation-chart" aria-hidden="true">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`}>
        {[1, 0.75, 0.45].map((share) => (
          <polygon className="preparation-ring" points={polygon(total, () => RADIUS * share)} key={share} />
        ))}
        {dimensions.map((dimension, index) => {
          const [x, y] = pointAt(index, total, RADIUS)
          return <line className="preparation-ring" x1={CENTER} y1={CENTER} x2={x} y2={y} key={dimension.key} />
        })}
        <g className="preparation-shape">
          <polygon points={polygon(total, radiusOf)} />
          {dimensions.map((dimension, index) => {
            const [x, y] = pointAt(index, total, radiusOf(index))
            return <circle className={`level-${dimension.level}`} cx={x} cy={y} r="6" key={dimension.key} />
          })}
        </g>
      </svg>
      {dimensions.map((dimension, index) => {
        const [x, y] = pointAt(index, total, ICON_RADIUS)
        return (
          <span
            className={`preparation-tip level-${dimension.level}`}
            style={{ left: `${(x / SIZE) * 100}%`, top: `${(y / SIZE) * 100}%` }}
            key={dimension.key}
          >
            <PuzzleIcon name={DIMENSION_ICONS[dimension.key] ?? 'observe'} size={20} />
          </span>
        )
      })}
    </div>
  )
}
