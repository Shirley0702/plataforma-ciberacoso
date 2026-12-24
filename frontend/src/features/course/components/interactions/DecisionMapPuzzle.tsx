import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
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
  feedback?: string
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

/**
 * «Mapa de caminos»: cada camino se recorre para ver qué pasa y, en su bifurcación,
 * se elige la salida segura. Con los caminos reparados se marca el mejor inicio.
 */
export function DecisionMapPuzzle(props: DecisionMapPuzzleProps) {
  const { options, visual, completed } = props
  const run = usePuzzleRun()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const [repairs, setRepairs] = useState<Record<string, string>>({})
  const [visited, setVisited] = useState<string[]>([])
  const [wrongExits, setWrongExits] = useState<string[]>([])
  const [wrongStarts, setWrongStarts] = useState<string[]>([])
  const [chosen, setChosen] = useState<string | undefined>()

  const forkRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!openPath) return
    bringIntoView(forkRef.current)
    forkRef.current?.focus({ preventScroll: true })
  }, [openPath])

  const recommendedExit = (option: InteractionOption) => option.follow_up_options?.find((exit) => exit.recommended)
  const repairable = options.filter((option) => recommendedExit(option))
  const allRepaired = repairable.every((option) => repairs[option.id])
  const stage = completed || run.solved ? 2 : allRepaired ? 1 : 0
  const blocked = completed || props.saving || run.solved || run.outOfLives
  const open = options.find((option) => option.id === openPath)
  const exits = useMemo(() => (open ? shuffleOptions(open.follow_up_options ?? []) : []), [open])
  const repairedCount = completed ? repairable.length : repairable.filter((option) => repairs[option.id]).length

  const response = (nextRepairs: Record<string, string>, nextChosen?: string): InteractionResponse => ({
    selected_items: options.map((option) => option.id),
    chosen_option: nextChosen,
    classifications: nextRepairs,
  })

  const walk = (optionId: string) => {
    if (blocked || stage !== 0) return
    if (openPath === optionId) bringIntoView(forkRef.current)
    setOpenPath(optionId)
    setVisited((current) => (current.includes(optionId) ? current : [...current, optionId]))
    run.say(null)
  }

  const pickExit = (exitId: string) => {
    if (!open || blocked) return
    const exit = open.follow_up_options?.find((candidate) => candidate.id === exitId)
    if (!exit) return
    if (!exit.recommended) {
      setWrongExits((current) => [...current, exitId])
      run.fail('Esa salida no recupera el control.', [exit.feedback])
      return
    }
    const next = { ...repairs, [open.id]: exitId }
    setRepairs(next)
    setOpenPath(null)
    props.onChange(options.map((option) => option.id), chosen, next)
    const done = repairable.every((option) => next[option.id])
    run.say(done ? '¡Caminos reparados! Ahora marca por dónde empezar.' : `Camino reparado. ${open.principle ?? ''}`.trim())
  }

  const pickStart = (optionId: string) => {
    if (blocked || stage !== 1) return
    const option = options.find((candidate) => candidate.id === optionId)
    if (!option) return
    if (!option.recommended) {
      setWrongStarts((current) => [...current, optionId])
      run.fail('Ese camino no conserva tantas opciones.', [option.feedback])
      return
    }
    setChosen(optionId)
    props.onChange(options.map((candidate) => candidate.id), optionId, repairs)
    run.solve()
    void props.onCompletion(true, response(repairs, optionId))
  }

  const giveHint = () => {
    if (run.hintsLeft <= 0 || run.hintLocked) return
    if (stage === 1) {
      const decoy = options.find((option) => !option.recommended && !wrongStarts.includes(option.id))
      if (decoy) {
        setWrongStarts((current) => [...current, decoy.id])
        run.hint(`«${decoy.label}» no es el mejor inicio. Lo tachamos.`)
      }
      return
    }
    const target = open ?? repairable.find((option) => !repairs[option.id])
    const decoy = target?.follow_up_options?.find((exit) => !exit.recommended && !wrongExits.includes(exit.id))
    if (target?.principle) run.hint(target.principle)
    else if (decoy) {
      setWrongExits((current) => [...current, decoy.id])
      run.hint(`«${decoy.label}» no es la salida. La tachamos.`)
    }
  }

  const restart = () => {
    setRepairs({})
    setOpenPath(null)
    setWrongExits([])
    setWrongStarts([])
    setChosen(undefined)
    props.onChange(options.map((option) => option.id), undefined, {})
    run.restart()
  }

  return (
    <PuzzleFrame
      variant="map"
      guide={{ icon: 'route', title: 'Recorre cada camino y elige por dónde empezar', summary: props.prompt }}
      run={run}
      completed={completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      completedLabel="Simulación resuelta"
      progress={{ done: repairedCount, total: repairable.length, label: 'caminos reparados' }}
      onHint={giveHint}
      onRestart={restart}
      onSave={() => void props.onCompletion(true, response(repairs, chosen))}
    >
      <ol className="puzzle-stages" aria-label="Pasos del puzzle">
        {['Repara cada camino', 'Marca el mejor inicio'].map((title, index) => (
          <li className={index === stage ? 'is-current' : index < stage ? 'is-done' : ''} aria-current={index === stage ? 'step' : undefined} key={title}>
            <span aria-hidden="true">{index < stage ? <PuzzleIcon name="check" size={14} /> : index + 1}</span>
            {title}
          </li>
        ))}
      </ol>

      <section className="path-map" aria-label="Mapa de caminos">
        <span className="path-map-start" aria-hidden="true"><PuzzleIcon name="flag" size={18} /></span>
        <div className="path-map-branches" style={{ ['--paths' as string]: options.length }}>
          {options.map((option, index) => {
            const repaired = completed || Boolean(repairs[option.id])
            const exit = recommendedExit(option)
            const isOpen = openPath === option.id
            const isChosen = (completed && option.recommended) || chosen === option.id
            return (
              <Fragment key={option.id}>
                <article
                  className={`path-branch ${repaired ? 'is-repaired' : ''} ${isOpen ? 'is-open' : ''} ${isChosen ? 'is-chosen' : ''} ${wrongStarts.includes(option.id) ? 'is-crossed' : ''}`}
                >
                  <span className="path-branch-line" aria-hidden="true" />
                  <PuzzlePieceImage src={visual.pieces[index]} label={`Ilustración del camino ${index + 1}`} />
                  <strong>Camino {index + 1}: {option.label}</strong>
                  {(visited.includes(option.id) || repaired) && <p className="path-branch-outcome">{option.feedback}</p>}
                  {repaired && exit && (
                    <p className="path-branch-exit"><PuzzleIcon name="check" size={14} /> {exit.label}</p>
                  )}
                  {stage === 0 && !repaired && (
                    <button className="btn btn-outline-primary path-branch-button" type="button" disabled={blocked} aria-expanded={isOpen} onClick={() => walk(option.id)}>
                      <PuzzleIcon name="arrow" size={16} /> {visited.includes(option.id) ? 'Volver a este camino' : 'Recorrer'}
                    </button>
                  )}
                  {stage === 1 && !completed && (
                    <button className="btn btn-primary path-branch-button" type="button" disabled={blocked || wrongStarts.includes(option.id)} onClick={() => pickStart(option.id)}>
                      <PuzzleIcon name="flag" size={16} /> Empezar por aquí
                    </button>
                  )}
                </article>
                {/* Va junto a su camino: en el celular quedaba debajo de todos los demás. */}
                {isOpen && stage === 0 && (
                  <div className="path-fork" role="group" aria-label={`Bifurcación del camino ${index + 1}`} ref={forkRef} tabIndex={-1}>
                    <strong><PuzzleIcon name="route" size={16} /> {option.follow_up_prompt ?? '¿Cómo recuperas opciones?'}</strong>
                    <div>
                      {exits.map((exitOption) => (
                        <button
                          className={`path-exit ${wrongExits.includes(exitOption.id) ? 'is-rejected' : ''}`}
                          type="button"
                          disabled={blocked || wrongExits.includes(exitOption.id)}
                          onClick={() => pickExit(exitOption.id)}
                          key={exitOption.id}
                        >
                          {exitOption.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </Fragment>
            )
          })}
        </div>
      </section>
    </PuzzleFrame>
  )
}
