import { useMemo, useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionItem, InteractionResponse } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleFrame, usePuzzleRun } from './PuzzleFrame'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { shufflePieces } from './puzzleShuffle'

interface ToolkitPuzzleProps {
  items: InteractionItem[]
  selectedItemIds: string[]
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (itemIds: string[]) => void
  onCompletion: (completed: boolean, response?: InteractionResponse) => Promise<void>
}

/**
 * «Estante y mochila»: se toca una herramienta del estante para meterla en la
 * mochila (y otra vez para sacarla). La mochila tiene cupo justo; al cerrarla, lo
 * que no sirve rebota al estante con su motivo y cuesta una vida.
 */
export function ToolkitPuzzle(props: ToolkitPuzzleProps) {
  const { visual, completed } = props
  const run = usePuzzleRun()
  const items = useMemo(() => shufflePieces(props.items), [props.items])
  const recommended = props.items.filter((item) => item.recommended)
  const capacity = recommended.length
  const [packed, setPacked] = useState<string[]>([])
  const [kept, setKept] = useState<string[]>([])
  const [bounced, setBounced] = useState<string[]>([])
  const [discarded, setDiscarded] = useState<string[]>([])

  const inBag = completed ? recommended.map((item) => item.id) : packed
  const full = inBag.length >= capacity
  const blocked = completed || props.saving || run.solved || run.outOfLives
  const ordered = (ids: string[]) => props.items.map((item) => item.id).filter((itemId) => ids.includes(itemId))

  const toggle = (itemId: string) => {
    if (blocked || kept.includes(itemId) || discarded.includes(itemId)) return
    if (packed.includes(itemId)) {
      setPacked((current) => current.filter((id) => id !== itemId))
      run.say(null)
      return
    }
    if (full) {
      run.say(`La mochila está llena (${capacity} espacios). Saca algo antes de meter otra cosa.`)
      return
    }
    setPacked((current) => [...current, itemId])
    run.say(null)
  }

  const close = () => {
    if (blocked || !full) return
    const wrong = packed.filter((itemId) => !props.items.find((item) => item.id === itemId)?.recommended)
    const right = packed.filter((itemId) => !wrong.includes(itemId))
    setKept(right)
    props.onChange(ordered(right))
    if (!wrong.length) {
      run.solve()
      void props.onCompletion(true, { selected_items: ordered(packed) })
      return
    }
    setPacked(right)
    setBounced(wrong)
    window.setTimeout(() => setBounced([]), 600)
    run.fail(
      wrong.length === 1 ? '1 cosa no servía y rebotó al estante.' : `${wrong.length} cosas no servían y rebotaron al estante.`,
      wrong.map((itemId) => props.items.find((item) => item.id === itemId)?.detail),
    )
  }

  const giveHint = () => {
    if (run.hintsLeft <= 0 || run.hintLocked) return
    const trap = items.find((item) => !item.recommended && !discarded.includes(item.id))
    if (!trap) return
    setDiscarded((current) => [...current, trap.id])
    setPacked((current) => current.filter((id) => id !== trap.id))
    run.hint(`«${trap.label}» no sirve aquí. La sacamos del estante.`)
  }

  const restart = () => {
    setPacked([])
    setKept([])
    props.onChange([])
    run.restart()
  }

  return (
    <PuzzleFrame
      variant="shelf"
      guide={{ icon: 'shield', title: 'Llena la mochila solo con lo que sirve', summary: props.prompt.replace(/:$/, '.') }}
      run={run}
      completed={completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      completedLabel="Kit construido"
      progress={{ done: completed ? capacity : kept.length, total: capacity, label: 'herramientas confirmadas' }}
      onHint={giveHint}
      onRestart={restart}
      onSave={() => void props.onCompletion(true, { selected_items: ordered(packed) })}
    >
      <section className="shelf" aria-label="Estante de herramientas">
        {items.filter((item) => !discarded.includes(item.id)).map((item) => {
          const isIn = inBag.includes(item.id)
          const isKept = completed ? isIn : kept.includes(item.id)
          return (
            <button
              type="button"
              className={`shelf-tool ${isIn ? 'is-packed' : ''} ${isKept ? 'is-kept' : ''} ${bounced.includes(item.id) ? 'is-rejected' : ''}`}
              aria-pressed={isIn}
              disabled={blocked || isKept}
              onClick={() => toggle(item.id)}
              key={item.id}
            >
              <PuzzlePieceImage visual={visual} pieceIndex={props.items.indexOf(item)} label="" />
              <span>{item.label}</span>
              {isIn && <span className="shelf-tool-badge" aria-hidden="true"><PuzzleIcon name={isKept ? 'check' : 'shield'} size={14} /></span>}
            </button>
          )
        })}
      </section>

      <section className={`backpack ${full ? 'is-full' : ''}`} aria-label="Mochila">
        <span className="backpack-icon" aria-hidden="true"><PuzzleIcon name="shield" size={22} /></span>
        <span className="backpack-slots" aria-hidden="true">
          {Array.from({ length: capacity }, (_, index) => (
            <i className={index < inBag.length ? (index < kept.length || completed ? 'is-kept' : 'is-filled') : ''} key={index} />
          ))}
        </span>
        <strong>{inBag.length} de {capacity} espacios</strong>
        {!completed && !run.solved && (
          <button className="btn btn-primary puzzle-check-button" type="button" disabled={blocked || !full} onClick={close}>
            <PuzzleIcon name="check" size={16} /> Cerrar la mochila
          </button>
        )}
      </section>
    </PuzzleFrame>
  )
}
