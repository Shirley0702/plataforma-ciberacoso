import { useEffect, useMemo, useRef, useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { ApplicationPuzzleSlot, InteractionResponse } from '../../types'
import { bringIntoView } from '../../../../shared/utils/bringIntoView'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleFrame, usePuzzleRun } from './PuzzleFrame'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { shufflePieces } from './puzzleShuffle'

interface ApplicationBuilderPuzzleProps {
  slots: ApplicationPuzzleSlot[]
  selectedItemIds: string[]
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (optionIds: string[]) => void
  onCompletion: (completed: boolean, response?: InteractionResponse) => Promise<void>
}

interface Phrase {
  key: string
  slotId: string
  optionId: string
  label: string
  feedback?: string
  recommended?: boolean
}

const missingText = (count: number) => (count === 1 ? 'Falta 1 espacio' : `Faltan ${count} espacios`)
const phraseKey = (slotId: string, optionId: string) => `${slotId}|${optionId}`

/**
 * «Completa la frase»: un mensaje con espacios en blanco. Se toca un espacio y se
 * elige la frase entre TODAS las del banco (también las de otros espacios). Al
 * enviar, los espacios incorrectos se vacían con su motivo y cuestan una vida.
 */
export function ApplicationBuilderPuzzle(props: ApplicationBuilderPuzzleProps) {
  const { slots, visual, completed } = props
  const run = usePuzzleRun()
  const phrases = useMemo(() => shufflePieces(slots.flatMap((slot) => slot.options.map((option): Phrase => ({
    key: phraseKey(slot.id, option.id),
    slotId: slot.id,
    optionId: option.id,
    label: option.label,
    feedback: option.feedback,
    recommended: option.recommended,
  })).map((phrase) => ({ ...phrase, id: phrase.key })))), [slots])
  const [filled, setFilled] = useState<Record<string, string>>({})
  const [locked, setLocked] = useState<string[]>([])
  const [active, setActive] = useState<string | null>(null)
  const [wrongSlots, setWrongSlots] = useState<string[]>([])
  const [discarded, setDiscarded] = useState<string[]>([])

  const bankRef = useRef<HTMLElement>(null)

  // En el celular el banco quedaba bajo la pantalla al tocar un espacio.
  useEffect(() => {
    if (active) bringIntoView(bankRef.current)
  }, [active])

  const solutionFor = (slotId: string) => phrases.find((phrase) => phrase.slotId === slotId && phrase.recommended)
  const shown: Record<string, string> = completed
    ? Object.fromEntries(slots.map((slot) => [slot.id, solutionFor(slot.id)?.key ?? '']))
    : filled
  const used = Object.values(filled)
  const allFilled = slots.every((slot) => filled[slot.id])
  const blocked = completed || props.saving || run.solved || run.outOfLives
  const toIds = (source: Record<string, string>) => slots
    .map((slot) => phrases.find((phrase) => phrase.key === source[slot.id])?.optionId)
    .filter((optionId): optionId is string => Boolean(optionId))

  const put = (slotId: string, key: string) => {
    if (blocked || locked.includes(slotId)) return
    const next = { ...filled }
    for (const [otherSlot, otherKey] of Object.entries(next)) {
      if (otherKey === key && !locked.includes(otherSlot)) delete next[otherSlot]
    }
    next[slotId] = key
    setFilled(next)
    setActive(slots.find((slot) => !next[slot.id] && !locked.includes(slot.id))?.id ?? null)
    run.say(null)
  }

  const clear = (slotId: string) => {
    if (blocked || locked.includes(slotId)) return
    const next = { ...filled }
    delete next[slotId]
    setFilled(next)
    setActive(slotId)
  }

  const send = () => {
    if (blocked || !allFilled) return
    setActive(null)
    const wrong = slots.filter((slot) => filled[slot.id] !== solutionFor(slot.id)?.key).map((slot) => slot.id)
    const right = slots.map((slot) => slot.id).filter((slotId) => !wrong.includes(slotId))
    setLocked(right)
    if (!wrong.length) {
      props.onChange(toIds(filled))
      run.solve()
      void props.onCompletion(true, { selected_items: toIds(filled) })
      return
    }
    const why = wrong.map((slotId) => {
      const phrase = phrases.find((candidate) => candidate.key === filled[slotId])
      if (!phrase) return undefined
      // Una frase incorrecta no va en ninguna parte: se explica su motivo, esté donde esté.
      return phrase.recommended ? `«${phrase.label}» va en otra parte del mensaje.` : phrase.feedback
    })
    const kept = Object.fromEntries(Object.entries(filled).filter(([slotId]) => !wrong.includes(slotId)))
    setFilled(kept)
    setWrongSlots(wrong)
    window.setTimeout(() => setWrongSlots([]), 600)
    props.onChange(toIds(kept))
    run.fail(wrong.length === 1 ? '1 espacio no encajaba y se vació.' : `${wrong.length} espacios no encajaban y se vaciaron.`, why)
  }

  const giveHint = () => {
    if (run.hintsLeft <= 0 || run.hintLocked) return
    const decoy = phrases.find((phrase) => !phrase.recommended && !discarded.includes(phrase.key) && !used.includes(phrase.key))
    if (!decoy) return
    setDiscarded((current) => [...current, decoy.key])
    run.hint(`«${decoy.label}» no va en ningún espacio. La quitamos del banco.`)
  }

  const restart = () => {
    setFilled({})
    setLocked([])
    setDiscarded([])
    props.onChange([])
    run.restart()
  }

  const bank = phrases.filter((phrase) => !used.includes(phrase.key) && !discarded.includes(phrase.key))
  const activeSlot = slots.find((slot) => slot.id === active)

  return (
    <PuzzleFrame
      variant="cloze"
      guide={{ icon: 'puzzle', title: 'Completa el mensaje', summary: props.prompt }}
      run={run}
      completed={completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      completedLabel="Respuesta construida"
      progress={{ done: completed ? slots.length : locked.length, total: slots.length, label: 'espacios correctos' }}
      onHint={giveHint}
      onRestart={restart}
      onSave={() => void props.onCompletion(true, { selected_items: toIds(filled) })}
    >
      <section className="cloze-letter" aria-label="Mensaje con espacios">
        <PuzzlePieceImage src={visual.pieces[0]} label="Ilustración del mensaje" />
        <ol>
          {slots.map((slot, index) => {
            const phrase = phrases.find((candidate) => candidate.key === shown[slot.id])
            const isLocked = completed || locked.includes(slot.id)
            return (
              <li key={slot.id}>
                <small>{index + 1}. {slot.label}</small>
                {isLocked && phrase ? (
                  <span className="cloze-blank is-locked"><PuzzleIcon name="check" size={14} /> {phrase.label}</span>
                ) : (
                  <button
                    type="button"
                    className={`cloze-blank ${phrase ? 'is-filled' : ''} ${active === slot.id ? 'is-active' : ''} ${wrongSlots.includes(slot.id) ? 'is-rejected' : ''}`}
                    disabled={blocked}
                    aria-expanded={active === slot.id}
                    aria-label={`Espacio ${index + 1}, ${slot.label}: ${phrase ? phrase.label : 'vacío'}. ${slot.prompt}`}
                    onClick={() => (active === slot.id && phrase ? clear(slot.id) : setActive(slot.id))}
                  >
                    {phrase ? phrase.label : <><PuzzleIcon name="chevron-right" size={14} /> {slot.prompt}</>}
                  </button>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      {!completed && !run.solved && (
        <section ref={bankRef} className="cloze-bank" aria-label="Banco de frases">
          <strong>{activeSlot ? `Elige para «${activeSlot.label}»` : 'Toca un espacio del mensaje'}</strong>
          <div>
            {bank.map((phrase) => (
              <button type="button" className="cloze-chip" disabled={blocked || !activeSlot} onClick={() => activeSlot && put(activeSlot.id, phrase.key)} key={phrase.key}>
                {phrase.label}
              </button>
            ))}
          </div>
        </section>
      )}

      {!completed && !run.solved && !run.outOfLives && (
        <div className="puzzle-check-row">
          <button className="btn btn-primary puzzle-check-button" type="button" disabled={blocked || !allFilled} onClick={send}>
            <PuzzleIcon name="arrow" size={16} /> Enviar
          </button>
          {!allFilled && <span className="puzzle-missing">{missingText(slots.filter((slot) => !filled[slot.id]).length)}</span>}
        </div>
      )}
    </PuzzleFrame>
  )
}
