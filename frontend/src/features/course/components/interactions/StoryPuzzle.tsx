import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { shufflePieces } from './puzzleShuffle'
import { usePieceDrag } from './usePieceDrag'

const PANELS = [0, 1, 2, 3]
const LETTERS = ['A', 'B', 'C', 'D']
const REJECTION_MS = 650
const panelId = (index: number) => `vineta-${index}`
const frameId = (index: number) => `cuadro-${index}`

interface StoryPuzzleProps {
  visual: CoursePuzzleVisual
  completed: boolean
  children: ReactNode
}

/**
 * Primer paso de cada actividad: ordenar las 4 viñetas del caso. Cuenta la
 * historia con imágenes en lugar de texto y abre el puzzle al completarse.
 */
export function StoryPuzzle({ visual, completed, children }: StoryPuzzleProps) {
  const [placed, setPlaced] = useState<number[]>([])
  const [rejected, setRejected] = useState<string | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const tray = useMemo(
    () => shufflePieces(PANELS.map((index) => ({ id: panelId(index), index }))).map((panel, position) => ({ ...panel, letter: LETTERS[position] })),
    [],
  )
  const done = completed || placed.length === PANELS.length

  useEffect(() => {
    if (!rejected) return undefined
    const timer = window.setTimeout(() => setRejected(null), REJECTION_MS)
    return () => window.clearTimeout(timer)
  }, [rejected])

  const place = (pieceId: string, zoneId: string) => {
    const panel = tray.find((candidate) => candidate.id === pieceId)
    const frame = Number(zoneId.replace('cuadro-', ''))
    if (!panel || placed.includes(panel.index) || frame !== placed.length) return
    if (panel.index !== frame) {
      setMistakes((current) => current + 1)
      setRejected(pieceId)
      return
    }
    setPlaced((current) => [...current, panel.index])
  }

  const drag = usePieceDrag({ disabled: done, onDrop: place })
  const held = tray.find((panel) => panel.id === drag.heldId)

  if (done) {
    return (
      <>
        {!completed && (
          <div className="story-strip is-done" aria-label="Historia ordenada">
            {PANELS.map((index) => (
              <PuzzlePieceImage visual={visual} pieceIndex={index} label={`Viñeta ${index + 1} de la historia`} key={index} />
            ))}
          </div>
        )}
        {children}
      </>
    )
  }

  return (
    <div className="story-puzzle">
      <PuzzleGuide icon="sequence" title="Ordena la historia" summary="Mira las viñetas y ponlas en el orden en que pasa el caso." />
      <ol className="story-frames" aria-label="Historia">
        {PANELS.map((index) => {
          const filled = placed.includes(index)
          const next = index === placed.length
          return (
            <li className="story-frame" key={index}>
              <span className="story-frame-number" aria-hidden="true">{index + 1}</span>
              {filled ? (
                <PuzzlePieceImage visual={visual} pieceIndex={index} label={`Cuadro ${index + 1}, completo`} />
              ) : (
                <button
                  className={`story-hole ${next ? 'is-next' : ''}`}
                  type="button"
                  disabled={!next || !held}
                  aria-label={held && next ? `Colocar viñeta ${held.letter} en el cuadro ${index + 1}` : `Cuadro ${index + 1}, vacío`}
                  {...drag.zoneProps(frameId(index), !next)}
                >
                  <PuzzleIcon name="puzzle" size={18} />
                </button>
              )}
            </li>
          )
        })}
      </ol>
      <section className="story-tray" aria-label="Viñetas sueltas">
        {tray.filter((panel) => !placed.includes(panel.index)).map((panel) => (
          <button
            className={`story-panel ${drag.heldId === panel.id ? 'is-held' : ''} ${rejected === panel.id ? 'is-rejected' : ''}`}
            aria-label={`Viñeta ${panel.letter}`}
            key={panel.id}
            {...drag.pieceProps(panel.id)}
          >
            <PuzzlePieceImage visual={visual} pieceIndex={panel.index} label="" />
          </button>
        ))}
      </section>
      <p className="puzzle-live-note" role="status">
        {rejected
          ? 'Esa viñeta no va en ese cuadro. Fíjate en qué pasa primero.'
          : `Cuadro ${placed.length + 1} de 4${mistakes ? ` · Errores: ${mistakes}` : ''}`}
      </p>
    </div>
  )
}
