import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionOption, InteractionResponse } from '../../types'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { SocketPuzzle } from './SocketPuzzle'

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

const START_ZONE = 'primer-paso'
const pathZone = (optionId: string) => `camino|${optionId}`
const recoveryKey = (optionId: string, recoveryId: string) => `salida|${optionId}|${recoveryId}`
const tokenKey = (optionId: string) => `token|${optionId}`

export function DecisionMapPuzzle(props: DecisionMapPuzzleProps) {
  const { options, visual } = props
  const recoveries = options.flatMap((option) => (option.follow_up_options ?? []).map((recovery) => ({ option, recovery })))
  const recommendedPath = options.find((option) => option.recommended)
  const solution: Record<string, string> = Object.fromEntries(
    recoveries.filter(({ recovery }) => recovery.recommended)
      .map(({ option, recovery }) => [recoveryKey(option.id, recovery.id), pathZone(option.id)]),
  )
  if (recommendedPath) solution[tokenKey(recommendedPath.id)] = START_ZONE

  const toResponse = (placements: Record<string, string>): InteractionResponse => {
    const classifications = Object.fromEntries(
      Object.keys(placements).filter((pieceId) => pieceId.startsWith('salida|'))
        .map((pieceId) => { const [, optionId, recoveryId] = pieceId.split('|'); return [optionId, recoveryId] }),
    )
    const chosen = Object.keys(placements).find((pieceId) => pieceId.startsWith('token|'))?.split('|')[1]
    return { selected_items: options.map((option) => option.id), chosen_option: chosen, classifications }
  }

  return (
    <SocketPuzzle
      variant="paths"
      guide={{ icon: 'route', title: 'Repara cada camino y elige por dónde empezar', summary: props.prompt }}
      stages={['Encaja la salida segura de cada camino', 'Elige el camino para empezar']}
      zones={[
        ...options.map((option, index) => ({
          id: pathZone(option.id),
          title: `Camino ${index + 1}: ${option.label}`,
          image: <PuzzlePieceImage visual={visual} pieceIndex={index} label={`Ilustración del camino ${index + 1}`} />,
        })),
        { id: START_ZONE, title: 'Primer paso más seguro', stage: 1, holeLabel: 'Suelta un camino' },
      ]}
      pieces={[
        ...recoveries.map(({ option, recovery }) => ({ id: recoveryKey(option.id, recovery.id), label: recovery.label })),
        ...options.map((option, index) => ({ id: tokenKey(option.id), label: `Camino ${index + 1}`, detail: option.label, stage: 1 })),
      ]}
      solution={solution}
      completed={props.completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      trayTitle="Piezas"
      holeLabel="Suelta una salida"
      completedLabel="Simulación resuelta"
      rejectReason={(pieceId, zoneId) => {
        if (pieceId.startsWith('token|')) {
          return zoneId === START_ZONE
            ? options.find((option) => tokenKey(option.id) === pieceId)?.feedback ?? 'Ese camino no conserva tantas opciones.'
            : 'Los caminos van en «Primer paso más seguro».'
        }
        const [, optionId, recoveryId] = pieceId.split('|')
        if (pathZone(optionId) !== zoneId) return 'Esa salida pertenece a otro camino.'
        return recoveries.find(({ option, recovery }) => option.id === optionId && recovery.id === recoveryId)?.recovery.feedback
      }}
      onPlaced={(placements) => {
        const response = toResponse(placements)
        props.onChange(response.selected_items ?? [], response.chosen_option, response.classifications ?? {})
      }}
      onSolved={(placements) => props.onCompletion(true, toResponse(placements))}
    />
  )
}
