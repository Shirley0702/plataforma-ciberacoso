import { useEffect, useMemo, useRef, useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionOption, InteractionResponse } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleFrame, usePuzzleRun } from './PuzzleFrame'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { shufflePieces } from './puzzleShuffle'

interface DialogueBuilderPuzzleProps {
  options: InteractionOption[]
  exploredOptionIds: string[]
  chosenOptionId?: string
  completed: boolean
  feedback?: string
  saving: boolean
  prompt: string
  visual: CoursePuzzleVisual
  onChange: (optionIds: string[], chosenOptionId?: string) => void
  onCompletion: (completed: boolean, response?: InteractionResponse) => Promise<void>
}

interface ChatLine {
  id: string
  from: 'situacion' | 'yo' | 'reaccion'
  text: string
  tone?: 'ok' | 'bad'
}

const TYPING_MS = 900

/**
 * «Chat en vivo»: una conversación simulada. Eliges qué responder y ves cómo sigue;
 * si la respuesta no protege, la conversación se complica y vuelves a intentarlo.
 */
export function DialogueBuilderPuzzle(props: DialogueBuilderPuzzleProps) {
  const { options, visual, completed } = props
  const run = usePuzzleRun()
  const replies = useMemo(() => shufflePieces(options), [options])
  const recommended = options.find((option) => option.recommended)
  const [lines, setLines] = useState<ChatLine[]>([])
  const [tried, setTried] = useState<string[]>([])
  const [typing, setTyping] = useState(false)
  const logRef = useRef<HTMLOListElement>(null)

  const blocked = completed || props.saving || run.solved || run.outOfLives || typing

  useEffect(() => {
    const log = logRef.current
    if (log && typeof log.scrollTo === 'function') log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' })
  }, [lines, typing])

  const response = (): InteractionResponse => ({
    selected_items: options.map((option) => option.id),
    chosen_option: recommended?.id,
  })

  const send = (option: InteractionOption) => {
    if (blocked || tried.includes(option.id)) return
    setLines((current) => [...current, { id: `yo-${option.id}-${current.length}`, from: 'yo', text: option.label, tone: option.recommended ? 'ok' : 'bad' }])
    setTyping(true)
    run.say(null)
    window.setTimeout(() => {
      setTyping(false)
      setLines((current) => [...current, {
        id: `reaccion-${option.id}-${current.length}`,
        from: 'reaccion',
        text: option.feedback ?? '',
        tone: option.recommended ? 'ok' : 'bad',
      }])
      if (option.recommended) {
        const result = response()
        props.onChange(result.selected_items ?? [], result.chosen_option)
        run.solve()
        void props.onCompletion(true, result)
      } else {
        setTried((current) => [...current, option.id])
        run.fail('La conversación se complicó. Elige otra respuesta.')
      }
    }, TYPING_MS)
  }

  const giveHint = () => {
    if (run.hintsLeft <= 0 || run.hintLocked) return
    const decoy = replies.find((option) => !option.recommended && !tried.includes(option.id))
    if (decoy) {
      setTried((current) => [...current, decoy.id])
      run.hint(`«${decoy.label}» tampoco protege. La quitamos.`)
    } else {
      run.hint('Busca la frase que pone un límite sin atacar y te deja decidir después.')
    }
  }

  const restart = () => {
    setLines([])
    setTried([])
    run.restart()
  }

  const finished = completed || run.solved
  const shownLines: ChatLine[] = completed && recommended
    ? [
        { id: 'yo-final', from: 'yo', text: recommended.label, tone: 'ok' },
        { id: 'reaccion-final', from: 'reaccion', text: recommended.feedback ?? '', tone: 'ok' },
      ]
    : lines

  return (
    <PuzzleFrame
      variant="chat"
      guide={{ icon: 'chat', title: 'Responde en el chat y mira cómo sigue', summary: 'Conversación simulada: no se envía nada.' }}
      run={run}
      completed={completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      completedLabel="Respuesta protectora construida"
      progress={{ done: finished ? 1 : 0, total: 1, label: 'respuestas que protegen' }}
      onHint={giveHint}
      onRestart={restart}
      onSave={() => void props.onCompletion(true, response())}
    >
      <section className="chat-phone" aria-label="Conversación simulada">
        <header className="chat-phone-header">
          <PuzzlePieceImage visual={visual} pieceIndex={0} label="Ilustración de la conversación" />
          <span><strong>Conversación</strong><small>Simulada</small></span>
        </header>
        <ol className="chat-phone-log" ref={logRef} aria-live="polite">
          <li className="chat-line is-situacion">{props.prompt}</li>
          {shownLines.map((line) => (
            <li className={`chat-line is-${line.from} ${line.tone ? `is-${line.tone}` : ''}`} key={line.id}>
              {line.from === 'reaccion' && (
                <PuzzleIcon name={line.tone === 'ok' ? 'check' : 'escalate'} size={14} />
              )}
              <span>{line.text}</span>
            </li>
          ))}
          {typing && <li className="chat-typing" aria-label="Escribiendo"><span /><span /><span /></li>}
        </ol>
        {!finished && (
          <div className="chat-phone-replies" role="group" aria-label="Respuestas posibles">
            {replies.filter((option) => !tried.includes(option.id)).map((option) => (
              <button type="button" className="chat-reply" disabled={blocked} onClick={() => send(option)} key={option.id}>
                <PuzzleIcon name="reply" size={16} />
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        )}
      </section>
    </PuzzleFrame>
  )
}
