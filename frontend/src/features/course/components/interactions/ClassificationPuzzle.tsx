import { useMemo, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionCategory, InteractionItem, InteractionResponse } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleFrame, usePuzzleRun } from './PuzzleFrame'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { shufflePieces } from './puzzleShuffle'

interface ClassificationPuzzleProps {
  categories: InteractionCategory[]
  items: InteractionItem[]
  classifications: Record<string, string>
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (classifications: Record<string, string>) => void
  onCompletion: (completed: boolean, response?: InteractionResponse) => Promise<void>
}

const DROP_MS = 420

/**
 * «Cinta clasificadora»: las tarjetas llegan de una en una por la cinta y se mandan
 * al contenedor de su grupo (botón, número o ← →). Lleva la racha de aciertos.
 */
export function ClassificationPuzzle(props: ClassificationPuzzleProps) {
  const { categories, visual, completed } = props
  const run = usePuzzleRun()
  const items = useMemo(() => shufflePieces(props.items.filter((item) => item.category)), [props.items])
  const [sorted, setSorted] = useState<Record<string, string>>({})
  const [streak, setStreak] = useState(0)
  const [best, setBest] = useState(0)
  const [dropping, setDropping] = useState<string | null>(null)
  const [shake, setShake] = useState(false)
  const [ruledOut, setRuledOut] = useState<string[]>([])

  const current = items.find((item) => !sorted[item.id])
  const doneCount = completed ? items.length : Object.keys(sorted).length
  const blocked = completed || props.saving || run.solved || run.outOfLives || Boolean(dropping)

  const send = (categoryId: string) => {
    if (!current || blocked) return
    if (current.category !== categoryId) {
      setStreak(0)
      setShake(true)
      window.setTimeout(() => setShake(false), 450)
      const category = categories.find((candidate) => candidate.id === categoryId)
      run.fail(`No va en «${category?.label ?? categoryId}».`, [current.detail])
      return
    }
    setDropping(categoryId)
    const nextStreak = streak + 1
    setStreak(nextStreak)
    setBest((value) => Math.max(value, nextStreak))
    run.say(nextStreak >= 2 ? `¡Racha de ${nextStreak}!` : '¡Bien!')
    window.setTimeout(() => {
      const next = { ...sorted, [current.id]: categoryId }
      setSorted(next)
      setDropping(null)
      setRuledOut([])
      props.onChange(next)
      if (Object.keys(next).length === items.length) {
        run.solve()
        void props.onCompletion(true, { classifications: next })
      }
    }, DROP_MS)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const byNumber = Number(event.key)
    if (byNumber >= 1 && byNumber <= categories.length) { event.preventDefault(); send(categories[byNumber - 1].id) }
    if (categories.length === 2 && event.key === 'ArrowLeft') { event.preventDefault(); send(categories[0].id) }
    if (categories.length === 2 && event.key === 'ArrowRight') { event.preventDefault(); send(categories[1].id) }
  }

  const giveHint = () => {
    if (!current || run.hintsLeft <= 0 || run.hintLocked) return
    if (categories.length > 2) {
      const wrong = categories.find((category) => category.id !== current.category)
      if (wrong) {
        setRuledOut([wrong.id])
        run.hint(`«${current.label}» no va en «${wrong.label}».`)
        return
      }
    }
    run.hint(current.detail ?? 'Piensa quién decide en cada caso.')
  }

  const restart = () => {
    setSorted({})
    setStreak(0)
    props.onChange({})
    run.restart()
  }

  const finished = completed || run.solved
  const placed = completed
    ? Object.fromEntries(items.map((item) => [item.id, item.category as string]))
    : sorted

  return (
    <PuzzleFrame
      variant="conveyor"
      guide={{ icon: 'group', title: 'Manda cada tarjeta a su contenedor', summary: props.prompt.replace(/:$/, '.') }}
      run={run}
      completed={completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      completedLabel="Tablero clasificado"
      progress={{ done: doneCount, total: items.length, label: 'tarjetas' }}
      extraStat={<div><dt>Racha</dt><dd className="conveyor-streak">{streak}<span className="puzzle-scoreboard-of"> · mejor {best}</span></dd></div>}
      onHint={giveHint}
      onRestart={restart}
      onSave={() => void props.onCompletion(true, { classifications: sorted })}
    >
      <section className="conveyor" aria-label="Cinta clasificadora" onKeyDown={onKeyDown}>
        {current && !finished && (
          <div className="conveyor-lane">
            <div
              className={`conveyor-card ${dropping ? `is-dropping is-to-${categories.findIndex((category) => category.id === dropping)}` : ''} ${shake ? 'is-rejected' : ''}`}
              tabIndex={0}
              aria-label={`Tarjeta ${doneCount + 1} de ${items.length}: ${current.label}. Elige un contenedor.`}
              key={current.id}
            >
              <PuzzlePieceImage src={visual.pieces[props.items.indexOf(current)]} label={`Ilustración: ${current.label}`} />
              <strong>{current.label}</strong>
            </div>
            <span className="conveyor-belt" aria-hidden="true" />
            <span className="conveyor-queue" aria-hidden="true">
              {items.length - doneCount - 1 > 0 ? `+${items.length - doneCount - 1} en la cinta` : 'Última tarjeta'}
            </span>
          </div>
        )}
        <div className="conveyor-bins" style={{ gridTemplateColumns: `repeat(${Math.min(categories.length, 3)}, minmax(0, 1fr))` }}>
          {categories.map((category, index) => {
            const inside = items.filter((item) => placed[item.id] === category.id)
            return (
              <button
                type="button"
                className={`conveyor-bin ${dropping === category.id ? 'is-receiving' : ''} ${ruledOut.includes(category.id) ? 'is-crossed' : ''}`}
                disabled={blocked || finished || ruledOut.includes(category.id)}
                onClick={() => send(category.id)}
                key={category.id}
              >
                <span className="conveyor-bin-title">
                  <span className="visually-hidden">Mandar a </span>
                  {categories.length === 2 && index === 0 && <PuzzleIcon name="chevron-left" size={16} />}
                  {category.label}
                  {categories.length === 2 && index === 1 && <PuzzleIcon name="chevron-right" size={16} />}
                </span>
                {category.description && <small>{category.description}</small>}
                <span className="conveyor-bin-items">
                  {inside.map((item) => <span key={item.id}><PuzzleIcon name="check" size={12} /> {item.label}</span>)}
                </span>
              </button>
            )
          })}
        </div>
        {!finished && <p className="swipe-help" aria-hidden="true">Pulsa un contenedor<span className="key-hint">{categories.length === 2 ? ' o usa ← →' : ` o las teclas 1-${categories.length}`}</span></p>}
      </section>
    </PuzzleFrame>
  )
}
