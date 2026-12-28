import { useEffect, useMemo, useRef, useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionOption, InteractionResponse } from '../../types'
import { bringIntoView } from '../../../../shared/utils/bringIntoView'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleFrame, usePuzzleRun } from './PuzzleFrame'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { shuffleOptions } from './puzzleShuffle'

interface DecisionMapPuzzleProps {
  options: InteractionOption[]
  exploredOptionIds: string[]
  chosenOptionId?: string
  recoveryChoices: Record<string, string>
  completed: boolean
  saving: boolean
  prompt: string
  visual: CoursePuzzleVisual
  onChange: (
    optionIds: string[],
    chosenOptionId: string | undefined,
    recoveryChoices: Record<string, string>,
  ) => void
  onCompletion: (completed: boolean, response?: InteractionResponse) => Promise<void>
}

/** El caso termina en una pregunta que se contesta al final: al empezar solo se cuenta lo que pasó. */
const situationText = (prompt: string) => prompt.split('¿')[0].trim() || prompt

const recommendedExit = (option: InteractionOption) => option.follow_up_options?.find((exit) => exit.recommended)

/**
 * «Elige el primer paso»: se mira una idea a la vez (qué se hace, qué ocurre y qué conviene
 * hacer después) y, con las tres vistas, se elige la mejor para empezar.
 */
export function DecisionMapPuzzle(props: DecisionMapPuzzleProps) {
  const { options, visual, completed } = props
  const run = usePuzzleRun()
  const [ideaIndex, setIdeaIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [wrongAnswers, setWrongAnswers] = useState<string[]>([])
  const [wrongStarts, setWrongStarts] = useState<string[]>([])
  const [chosen, setChosen] = useState<string | undefined>()

  const boardRef = useRef<HTMLElement>(null)
  const whyRef = useRef<HTMLDivElement>(null)
  const shownIdea = useRef(ideaIndex)

  const finished = completed || run.solved
  const stage = finished ? 2 : ideaIndex >= options.length ? 1 : 0
  const blocked = completed || props.saving || run.solved || run.outOfLives
  const idea = stage === 0 ? options[ideaIndex] : undefined
  const exits = useMemo(() => shuffleOptions(idea?.follow_up_options ?? []), [idea])
  const answered = idea ? !recommendedExit(idea) || Boolean(answers[idea.id]) : false
  const lastWrong = idea?.follow_up_options?.find((exit) => exit.id === wrongAnswers.at(-1))
  const why = idea && answered ? idea.principle : lastWrong?.feedback
  const best = options.find((option) => option.recommended)

  // Al cambiar de idea o de paso, el foco pasa a lo nuevo y la pantalla lo sigue.
  useEffect(() => {
    if (shownIdea.current === ideaIndex) return
    shownIdea.current = ideaIndex
    bringIntoView(boardRef.current)
    boardRef.current?.focus({ preventScroll: true })
  }, [ideaIndex])

  useEffect(() => {
    if (why) bringIntoView(whyRef.current)
  }, [why, answered])

  const allIds = options.map((option) => option.id)

  const response = (chosenOption?: string): InteractionResponse => ({
    selected_items: allIds,
    chosen_option: chosenOption,
    classifications: answers,
  })

  const pickAnswer = (exitId: string) => {
    if (!idea || blocked || answered) return
    const exit = idea.follow_up_options?.find((candidate) => candidate.id === exitId)
    if (!exit) return
    if (!exit.recommended) {
      setWrongAnswers((current) => [...current, exitId])
      // El motivo se lee junto a la respuesta, no al pie del tablero.
      run.fail('')
      return
    }
    const next = { ...answers, [idea.id]: exitId }
    setAnswers(next)
    props.onChange(allIds, chosen, next)
    run.say(null)
  }

  const nextIdea = () => {
    run.say(null)
    setIdeaIndex((current) => current + 1)
  }

  const pickStart = (option: InteractionOption) => {
    if (blocked || stage !== 1) return
    if (!option.recommended) {
      setWrongStarts((current) => [...current, option.id])
      run.fail('Esa no es la mejor para empezar.', [option.feedback])
      return
    }
    setChosen(option.id)
    props.onChange(allIds, option.id, answers)
    run.solve()
    void props.onCompletion(true, response(option.id))
  }

  const giveHint = () => {
    if (run.hintsLeft <= 0 || run.hintLocked) return
    if (stage === 1) {
      const decoy = options.find((option) => !option.recommended && !wrongStarts.includes(option.id))
      if (!decoy) return
      setWrongStarts((current) => [...current, decoy.id])
      run.hint(`«${decoy.label}» no es la mejor. La tachamos.`)
      return
    }
    const decoy = idea?.follow_up_options?.find((exit) => !exit.recommended && !wrongAnswers.includes(exit.id))
    if (idea?.principle) run.hint(idea.principle)
    else if (decoy) {
      setWrongAnswers((current) => [...current, decoy.id])
      run.hint(`«${decoy.label}» no conviene. La tachamos.`)
    }
  }

  const restart = () => {
    setAnswers({})
    setIdeaIndex(0)
    setWrongAnswers([])
    setWrongStarts([])
    setChosen(undefined)
    props.onChange(allIds, undefined, {})
    run.restart()
  }

  const untouched = ideaIndex === 0 && !answered && wrongAnswers.length === 0

  return (
    <PuzzleFrame
      variant="decision"
      situation={{ image: visual.situation ?? visual.closing, text: situationText(props.prompt) }}
      run={run}
      completed={completed}
      saving={props.saving}
      feedback={best && (recommendedExit(best) ? best.principle : best.feedback)}
      completedLabel="Actividad resuelta"
      progress={{ done: stage === 0 ? ideaIndex : options.length, total: options.length, label: 'ideas' }}
      onHint={answered ? undefined : giveHint}
      onRestart={restart}
      onSave={() => void props.onCompletion(true, response(chosen))}
    >
      <div className="decision-bar">
        <ol className="puzzle-stages" aria-label="Pasos de la actividad">
          {['Mira qué pasa con cada idea', 'Elige la mejor'].map((title, index) => (
            <li className={index === stage ? 'is-current' : index < stage ? 'is-done' : ''} aria-current={index === stage ? 'step' : undefined} key={title}>
              <span aria-hidden="true">{index < stage ? <PuzzleIcon name="check" size={14} /> : index + 1}</span>
              {title}
            </li>
          ))}
        </ol>
        {idea && (
          <div className="decision-ideas" aria-hidden="true">
            {options.map((option, index) => (
              <span className={`${index === ideaIndex ? 'is-current' : ''} ${index < ideaIndex || (index === ideaIndex && answered) ? 'is-done' : ''}`} key={option.id}>
                <PuzzlePieceImage src={visual.pieces[index]} label="" />
                <PuzzleIcon name="check" size={18} />
              </span>
            ))}
          </div>
        )}
      </div>

      {idea && (
        <section className="decision-idea" aria-label={`Idea ${ideaIndex + 1} de ${options.length}`} ref={boardRef} tabIndex={-1} key={idea.id}>
          <PuzzlePieceImage src={visual.pieces[ideaIndex]} label={`Ilustración de la idea ${ideaIndex + 1}`} />
          <ol className="decision-flow">
            <li>
              <span className="decision-flow-icon"><PuzzleIcon name="idea" size={17} /></span>
              <span className="decision-flow-label">Idea {ideaIndex + 1} de {options.length}</span>
              <strong>{idea.label}</strong>
            </li>
            <li>
              <span className="decision-flow-icon"><PuzzleIcon name="arrow" size={17} /></span>
              <span className="decision-flow-label">Entonces…</span>
              <p>{idea.feedback}</p>
            </li>
            <li className="is-question">
              <span className="decision-flow-icon"><PuzzleIcon name="help" size={17} /></span>
              {exits.length > 0 && (
                <>
                  <strong className="decision-question">
                    ¿Qué conviene hacer ahora?
                    {untouched && <span className="decision-tip"><span aria-hidden="true">👇</span> Toca una</span>}
                  </strong>
                  <div className="decision-answers" role="group" aria-label="Respuestas">
                    {exits.map((exit) => {
                      const wrong = wrongAnswers.includes(exit.id)
                      const right = answers[idea.id] === exit.id
                      return (
                        <button
                          className={wrong ? 'is-rejected' : right ? 'is-right' : ''}
                          type="button"
                          disabled={blocked || wrong || answered}
                          onClick={() => pickAnswer(exit.id)}
                          key={exit.id}
                        >
                          <span className="decision-answer-mark" aria-hidden="true">{wrong ? '✕' : right ? '✓' : ''}</span>
                          {exit.label}
                        </button>
                      )
                    })}
                  </div>
                </>
              )}
              <div className="decision-why" ref={whyRef}>
                <div role="status">
                  {why && <p>{why}{!answered && !run.outOfLives && <strong> Prueba otra respuesta.</strong>}</p>}
                </div>
                {answered && (
                  <button className="btn btn-primary" type="button" disabled={blocked} onClick={nextIdea}>
                    {ideaIndex + 1 < options.length ? `Ver la idea ${ideaIndex + 2}` : 'Elegir la mejor'}
                  </button>
                )}
              </div>
            </li>
          </ol>
        </section>
      )}

      {stage > 0 && (
        <section className="decision-choice" aria-label="Elige la mejor idea" ref={boardRef} tabIndex={-1}>
          <strong className="decision-choice-title">
            {finished ? '¡Eso es! Este es el mejor primer paso' : 'Ya viste todas. ¿Con cuál empezarías?'}
          </strong>
          <ul style={{ ['--ideas' as string]: options.length }}>
            {options.map((option, index) => {
              const crossed = !finished && wrongStarts.includes(option.id)
              const content = (
                <>
                  <PuzzlePieceImage src={visual.pieces[index]} label="" />
                  <strong>{option.label}</strong>
                </>
              )
              return (
                <li key={option.id}>
                  {finished ? (
                    <div className={`decision-card ${option.recommended ? 'is-best' : 'is-other'}`}>
                      {content}
                      <span className="decision-card-tag">{option.recommended ? '★ Empieza por aquí' : 'Se puede arreglar, pero cuesta más'}</span>
                    </div>
                  ) : (
                    <button className={`decision-card ${crossed ? 'is-crossed' : ''}`} type="button" disabled={blocked || crossed} onClick={() => pickStart(option)}>
                      {content}
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </PuzzleFrame>
  )
}
