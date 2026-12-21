import { useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionCard, InteractionResponse } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleFrame, usePuzzleRun } from './PuzzleFrame'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { shufflePieces } from './puzzleShuffle'

interface VisualCaseLabProps {
  cards: InteractionCard[]
  answers: Record<string, string>
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (answers: Record<string, string>) => void
  onCompletion: (completed: boolean, responseOverride?: InteractionResponse) => Promise<void>
}

const SWIPE_DISTANCE = 90
const FLY_MS = 380

/**
 * «Desliza la carta»: cada situación es una carta del mazo. Se desliza (o se pulsa
 * la respuesta, o ← →) hacia la decisión que conserva opciones. Un error cuesta una vida.
 */
export function VisualCaseLab(props: VisualCaseLabProps) {
  const { cards, visual, completed } = props
  const run = usePuzzleRun()
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [rejected, setRejected] = useState<string[]>([])
  const [dragX, setDragX] = useState(0)
  const [flying, setFlying] = useState<'left' | 'right' | null>(null)
  const [shake, setShake] = useState(false)
  const start = useRef<{ x: number, id: number } | null>(null)

  const doneCount = completed ? cards.length : Object.keys(answers).length
  const card = cards.find((candidate) => !answers[candidate.id])
  const cardIndex = card ? cards.indexOf(card) : cards.length
  const sides = useMemo(
    () => (card ? shufflePieces(card.options).slice(0, 2) : []),
    [card],
  )
  const others = card ? card.options.filter((option) => !sides.includes(option)) : []
  const blocked = completed || props.saving || run.solved || run.outOfLives || Boolean(flying)

  const choose = (optionId: string) => {
    if (!card || blocked || rejected.includes(optionId)) return
    const option = card.options.find((candidate) => candidate.id === optionId)
    if (!option) return
    if (!option.recommended) {
      setRejected((current) => [...current, optionId])
      setShake(true)
      window.setTimeout(() => setShake(false), 450)
      setDragX(0)
      run.fail('Esa respuesta no conserva opciones.', [option.feedback])
      return
    }
    const side = sides[0]?.id === optionId ? 'left' : 'right'
    setFlying(side)
    run.say(option.feedback ?? '¡Bien!')
    window.setTimeout(() => {
      const next = { ...answers, [card.id]: optionId }
      setAnswers(next)
      setRejected([])
      setFlying(null)
      setDragX(0)
      props.onChange(next)
      if (Object.keys(next).length === cards.length) {
        run.solve()
        void props.onCompletion(true, { classifications: next })
      }
    }, FLY_MS)
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (blocked || event.button !== 0) return
    start.current = { x: event.clientX, id: event.pointerId }
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!start.current || start.current.id !== event.pointerId) return
    setDragX(event.clientX - start.current.x)
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return
    const distance = event.clientX - start.current.x
    start.current = null
    if (Math.abs(distance) >= SWIPE_DISTANCE && sides.length === 2) {
      choose(distance < 0 ? sides[0].id : sides[1].id)
    } else {
      setDragX(0)
    }
  }
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (sides.length < 2) return
    if (event.key === 'ArrowLeft') { event.preventDefault(); choose(sides[0].id) }
    if (event.key === 'ArrowRight') { event.preventDefault(); choose(sides[1].id) }
  }

  const giveHint = () => {
    if (!card || run.hintsLeft <= 0 || run.hintLocked) return
    run.hint(card.body || 'Piensa en qué respuesta te deja más opciones después.')
  }

  const restart = () => {
    setAnswers({})
    setRejected([])
    props.onChange({})
    run.restart()
  }

  const tilt = flying ? undefined : Math.max(-14, Math.min(14, dragX / 8))
  const leaning = dragX <= -40 ? 'left' : dragX >= 40 ? 'right' : null

  const renderSide = (index: number) => {
    const option = sides[index]
    if (!option) return null
    const side = index === 0 ? 'left' : 'right'
    return (
      <button
        type="button"
        className={`swipe-side is-${side} ${leaning === side ? 'is-leaning' : ''} ${rejected.includes(option.id) ? 'is-rejected' : ''}`}
        disabled={blocked || rejected.includes(option.id)}
        onClick={() => choose(option.id)}
      >
        {side === 'left' && <PuzzleIcon name="chevron-left" size={18} />}
        <span>{option.label}</span>
        {side === 'right' && <PuzzleIcon name="chevron-right" size={18} />}
      </button>
    )
  }

  return (
    <PuzzleFrame
      variant="swipe"
      guide={{ icon: 'target', title: 'Desliza cada carta hacia la mejor respuesta', summary: props.prompt }}
      run={run}
      completed={completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      completedLabel="Laboratorio resuelto"
      progress={{ done: doneCount, total: cards.length, label: 'cartas' }}
      onHint={giveHint}
      onRestart={restart}
      onSave={() => void props.onCompletion(true, { classifications: answers })}
    >
      {card && !completed && !run.solved && (
        <section className="swipe-table" aria-label="Mazo de situaciones">
          {renderSide(0)}
          <div className="swipe-deck">
            {cards.slice(cardIndex + 1, cardIndex + 3).map((next, offset) => (
              <span className={`swipe-card-back is-back-${offset + 1}`} aria-hidden="true" key={next.id} />
            ))}
            <div
              className={`swipe-card ${flying ? `is-flying-${flying}` : ''} ${shake ? 'is-rejected' : ''}`}
              style={tilt !== undefined && dragX ? { transform: `translateX(${dragX}px) rotate(${tilt}deg)` } : undefined}
              tabIndex={0}
              role="group"
              aria-roledescription="carta"
              aria-label={`Situación ${cardIndex + 1} de ${cards.length}: ${card.title}. Usa las flechas izquierda y derecha o los botones de respuesta.`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={() => { start.current = null; setDragX(0) }}
              onKeyDown={onKeyDown}
              key={card.id}
            >
              <PuzzlePieceImage visual={visual} pieceIndex={cardIndex} label={`Ilustración: ${card.title}`} />
              <strong>{card.title}</strong>
              <p>{card.prompt}</p>
            </div>
          </div>
          {renderSide(1)}
          {others.length > 0 && (
            <div className="swipe-more">
              {others.map((option) => (
                <button type="button" className="swipe-side" disabled={blocked || rejected.includes(option.id)} onClick={() => choose(option.id)} key={option.id}>
                  {option.label}
                </button>
              ))}
            </div>
          )}
          <p className="swipe-help" aria-hidden="true">Carta {cardIndex + 1} de {cards.length} · arrastra o usa ← →</p>
        </section>
      )}
      {(completed || run.solved) && (
        <ul className="swipe-summary">
          {cards.map((done, index) => (
            <li key={done.id}>
              <PuzzlePieceImage visual={visual} pieceIndex={index} label={`Ilustración: ${done.title}`} />
              <span><strong>{done.title}</strong>{done.options.find((option) => option.recommended)?.label}</span>
            </li>
          ))}
        </ul>
      )}
    </PuzzleFrame>
  )
}
