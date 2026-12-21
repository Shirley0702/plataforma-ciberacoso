import { useEffect, useMemo, useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionItem } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleFrame, usePuzzleRun } from './PuzzleFrame'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { shufflePieces } from './puzzleShuffle'

interface MatchingPuzzleProps {
  items: InteractionItem[]
  matches: Record<string, string>
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (matches: Record<string, string>) => void
  onCompletion: (completed: boolean, matches?: Record<string, string>) => Promise<void>
}

interface MemoryCard {
  id: string
  itemId: string
  kind: 'senal' | 'significado'
  text: string
  index: number
}

const MISMATCH_MS = 1300
const PEEK_MS = 1600

/** Errores permitidos sin perder estrellas: con 4 parejas, un par de intentos fallidos es normal. */
const freeMisses = (pairs: number) => Math.max(1, Math.floor(pairs / 2))

/** Evita que una pareja quede junta en el tablero (sería encontrarla sin buscar). */
function separatePairs(cards: MemoryCard[]) {
  const result = [...cards]
  for (let index = 1; index < result.length; index += 1) {
    if (result[index].itemId !== result[index - 1].itemId) continue
    const swap = result.findIndex((card, position) => position > index
      && card.itemId !== result[index - 1].itemId
      && (position + 1 >= result.length || result[position + 1].itemId !== result[index].itemId))
    const target = swap >= 0 ? swap : result.findIndex((card) => card.itemId !== result[index].itemId)
    if (target >= 0) [result[index], result[target]] = [result[target], result[index]]
  }
  return result
}

/**
 * «Memorama»: las señales y sus significados están boca abajo. Se voltean de dos en
 * dos; si forman pareja se quedan. Cuenta intentos en vez de vidas.
 */
export function MatchingPuzzle({ items, prompt, visual, completed, feedback, saving, onChange, onCompletion }: MatchingPuzzleProps) {
  const run = usePuzzleRun()
  const deck = useMemo(() => separatePairs(shufflePieces(items.flatMap((item, index): MemoryCard[] => [
    { id: `senal|${item.id}`, itemId: item.id, kind: 'senal', text: item.label, index },
    { id: `significado|${item.id}`, itemId: item.id, kind: 'significado', text: item.detail ?? item.label, index },
  ]))), [items])
  const [up, setUp] = useState<string[]>([])
  const [matched, setMatched] = useState<string[]>([])
  const [attempts, setAttempts] = useState(0)
  const [misses, setMisses] = useState(0)
  const [peek, setPeek] = useState(false)

  const pairsDone = completed ? items.length : matched.length
  const blocked = completed || saving || run.solved || peek

  useEffect(() => {
    if (up.length !== 2) return undefined
    const [first, second] = up.map((id) => deck.find((card) => card.id === id))
    if (first && second && first.itemId === second.itemId) return undefined
    const timer = window.setTimeout(() => setUp([]), MISMATCH_MS)
    return () => window.clearTimeout(timer)
  }, [up, deck])

  useEffect(() => {
    if (!peek) return undefined
    const timer = window.setTimeout(() => setPeek(false), PEEK_MS)
    return () => window.clearTimeout(timer)
  }, [peek])

  const toMatches = (itemIds: string[]) => Object.fromEntries(itemIds.map((itemId) => [itemId, itemId]))

  const flip = (card: MemoryCard) => {
    if (blocked || matched.includes(card.itemId) || up.includes(card.id)) return
    const current = up.length === 2 ? [] : up
    const next = [...current, card.id]
    setUp(next)
    if (next.length < 2) return
    setAttempts((value) => value + 1)
    const first = deck.find((candidate) => candidate.id === next[0])
    if (!first) return
    if (first.itemId === card.itemId) {
      const nextMatched = [...matched, card.itemId]
      setMatched(nextMatched)
      setUp([])
      onChange(toMatches(nextMatched))
      const item = items.find((candidate) => candidate.id === card.itemId)
      run.say(item ? `Pareja: «${item.label}» → ${item.detail ?? ''}` : '¡Pareja!')
      if (nextMatched.length === items.length) {
        run.solve(Math.max(0, misses - freeMisses(items.length)))
        void onCompletion(true, toMatches(nextMatched))
      }
      return
    }
    setMisses((value) => value + 1)
    run.say(first.kind === card.kind
      ? 'Dos cartas del mismo tipo: busca una señal y un significado.'
      : 'No forman pareja. Recuerda dónde estaban.')
  }

  const giveHint = () => {
    if (run.hintsLeft <= 0 || misses === 0) return
    setUp([])
    setPeek(true)
    run.hint('Mira bien: todas las cartas se muestran un momento.')
  }

  const showFace = (card: MemoryCard) => completed || peek || matched.includes(card.itemId) || up.includes(card.id)

  return (
    <PuzzleFrame
      variant="memory"
      guide={{ icon: 'connect', title: 'Encuentra cada señal con su significado', summary: prompt }}
      run={{ ...run, hintLocked: misses === 0 }}
      completed={completed}
      saving={saving}
      feedback={feedback}
      visual={visual}
      completedLabel="Señales conectadas"
      progress={{ done: pairsDone, total: items.length, label: 'parejas' }}
      showLives={false}
      extraStat={<div><dt>Intentos</dt><dd>{attempts}</dd></div>}
      onHint={giveHint}
      onRestart={() => undefined}
      onSave={() => void onCompletion(true, toMatches(matched))}
    >
      <section className="memory-grid" aria-label="Cartas del memorama">
        {deck.map((card, position) => {
          const face = showFace(card)
          const isMatched = completed || matched.includes(card.itemId)
          return (
            <button
              type="button"
              className={`memory-card is-${card.kind} ${face ? 'is-up' : ''} ${isMatched ? 'is-matched' : ''}`}
              disabled={blocked || isMatched}
              aria-label={face ? `${card.kind === 'senal' ? 'Señal' : 'Significado'}: ${card.text}` : `Carta ${position + 1} boca abajo`}
              onClick={() => flip(card)}
              key={card.id}
            >
              <span className="memory-card-inner" aria-hidden="true">
                <span className="memory-card-back"><PuzzleIcon name="help" size={26} /></span>
                <span className="memory-card-face">
                  {card.kind === 'senal' && <PuzzlePieceImage visual={visual} pieceIndex={card.index} label="" />}
                  <small>{card.kind === 'senal' ? 'Señal' : 'Significado'}</small>
                  <span>{card.text}</span>
                  {isMatched && <PuzzleIcon name="check" size={16} />}
                </span>
              </span>
            </button>
          )
        })}
      </section>
    </PuzzleFrame>
  )
}
