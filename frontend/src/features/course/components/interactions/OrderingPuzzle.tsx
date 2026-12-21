import { useMemo, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionItem } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleFrame, usePuzzleRun } from './PuzzleFrame'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { shufflePieces } from './puzzleShuffle'

interface OrderingPuzzleProps {
  items: InteractionItem[]
  orderedItemIds: string[]
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  privacyNote?: string
  saving: boolean
  onChange: (itemIds: string[]) => void
  onCompletion: (completed: boolean, itemIds?: string[]) => Promise<void>
}

type Mark = 'ok' | 'off'

/**
 * «Descifra el orden»: los pasos llegan desordenados. Se suben y bajan (▲▼ o
 * Alt+flechas) y al comprobar cada paso se pinta: verde en su lugar (queda fijo),
 * ámbar fuera de lugar. Como un código secreto: 3 vidas para descifrarlo.
 */
export function OrderingPuzzle({ items, prompt, visual, completed, feedback, privacyNote, saving, onChange, onCompletion }: OrderingPuzzleProps) {
  const run = usePuzzleRun()
  const initial = useMemo(() => shufflePieces(items).map((item) => item.id), [items])
  const [order, setOrder] = useState<string[]>(initial)
  const [marks, setMarks] = useState<Record<string, Mark>>({})
  const [moved, setMoved] = useState<string | null>(null)

  const solution = items.map((item) => item.id)
  const shownOrder = completed ? solution : order
  const fixed = (itemId: string) => completed || marks[itemId] === 'ok'
  const blocked = completed || saving || run.solved || run.outOfLives
  const correctCount = completed ? items.length : solution.filter((itemId) => marks[itemId] === 'ok').length

  const move = (itemId: string, direction: -1 | 1) => {
    if (blocked || fixed(itemId)) return
    const from = order.indexOf(itemId)
    let to = from + direction
    while (to >= 0 && to < order.length && fixed(order[to])) to += direction
    if (to < 0 || to >= order.length) return
    const next = [...order]
    next[from] = order[to]
    next[to] = itemId
    setOrder(next)
    setMoved(itemId)
    setMarks((current) => {
      const rest = { ...current }
      if (rest[itemId] === 'off') delete rest[itemId]
      if (rest[order[to]] === 'off') delete rest[order[to]]
      return rest
    })
    onChange(next)
    run.say(null)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLLIElement>, itemId: string) => {
    if (!event.altKey) return
    if (event.key === 'ArrowUp') { event.preventDefault(); move(itemId, -1) }
    if (event.key === 'ArrowDown') { event.preventDefault(); move(itemId, 1) }
  }

  const check = () => {
    if (blocked) return
    const next: Record<string, Mark> = Object.fromEntries(order.map((itemId, index) => [itemId, solution[index] === itemId ? 'ok' : 'off']))
    setMarks(next)
    const off = order.filter((itemId) => next[itemId] === 'off')
    if (!off.length) {
      run.solve()
      void onCompletion(true, order)
      return
    }
    run.fail(
      off.length === 1 ? '1 paso está fuera de lugar.' : `${off.length} pasos están fuera de lugar.`,
      off.slice(0, 2).map((itemId) => {
        const item = items.find((candidate) => candidate.id === itemId)
        if (!item) return undefined
        return solution.indexOf(itemId) < order.indexOf(itemId) ? `«${item.label}» va antes.` : `«${item.label}» va después.`
      }),
    )
  }

  const giveHint = () => {
    if (run.hintsLeft <= 0 || run.hintLocked) return
    const pending = items.find((item) => !fixed(item.id))
    if (pending) run.hint(`«${pending.label}»: ${pending.detail ?? 'piensa qué necesitas antes de este paso.'}`)
  }

  const restart = () => {
    setOrder(initial)
    setMarks({})
    onChange(initial)
    run.restart()
  }

  return (
    <PuzzleFrame
      variant="code"
      guide={{ icon: 'sequence', title: 'Descifra el orden de la ruta', summary: prompt }}
      run={run}
      completed={completed}
      saving={saving}
      feedback={feedback}
      visual={visual}
      completedLabel="Ruta completa"
      progress={{ done: correctCount, total: items.length, label: 'pasos en su lugar' }}
      onHint={giveHint}
      onRestart={restart}
      onSave={() => void onCompletion(true, order)}
      before={privacyNote ? <p className="interaction-privacy"><strong>Cuida tu privacidad:</strong> {privacyNote}</p> : undefined}
    >
      <ol className="code-list" aria-label="Pasos de la ruta">
        {shownOrder.map((itemId, index) => {
          const item = items.find((candidate) => candidate.id === itemId)
          if (!item) return null
          const mark = completed ? 'ok' : marks[itemId]
          return (
            <li
              className={`code-row ${mark ? `is-${mark}` : ''} ${moved === itemId ? 'is-moved' : ''}`}
              onKeyDown={(event) => onKeyDown(event, itemId)}
              key={itemId}
            >
              <span className="code-row-number" aria-hidden="true">{mark === 'ok' ? <PuzzleIcon name="check" size={14} /> : index + 1}</span>
              <PuzzlePieceImage visual={visual} pieceIndex={items.indexOf(item)} label="" />
              <span className="code-row-label">
                <strong>{item.label}</strong>
                {mark && <small className="visually-hidden">{mark === 'ok' ? 'En su lugar' : 'Fuera de lugar'}</small>}
                {mark === 'off' && <small aria-hidden="true">Fuera de lugar</small>}
              </span>
              {!fixed(itemId) && (
                <span className="code-row-moves">
                  <button type="button" className="code-move" disabled={blocked || index === 0} onClick={() => move(itemId, -1)} aria-label={`Subir «${item.label}»`}>▲</button>
                  <button type="button" className="code-move" disabled={blocked || index === shownOrder.length - 1} onClick={() => move(itemId, 1)} aria-label={`Bajar «${item.label}»`}>▼</button>
                </span>
              )}
            </li>
          )
        })}
      </ol>

      {!completed && !run.solved && !run.outOfLives && (
        <div className="puzzle-check-row">
          <button className="btn btn-primary puzzle-check-button" type="button" disabled={blocked} onClick={check}>
            <PuzzleIcon name="check" size={16} /> Comprobar
          </button>
          <span className="puzzle-missing">Verde: en su lugar · Ámbar: fuera de lugar</span>
        </div>
      )}
    </PuzzleFrame>
  )
}
