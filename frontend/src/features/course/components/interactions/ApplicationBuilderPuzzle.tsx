import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { ApplicationPuzzleSlot, InteractionResponse } from '../../types'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { SocketPuzzle } from './SocketPuzzle'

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

const pieceKey = (slotId: string, optionId: string) => `${slotId}|${optionId}`

export function ApplicationBuilderPuzzle(props: ApplicationBuilderPuzzleProps) {
  const { slots, visual } = props
  const options = slots.flatMap((slot) => slot.options.map((option) => ({ slot, option })))
  const toIds = (placements: Record<string, string>) => slots
    .map((slot) => Object.keys(placements).find((pieceId) => placements[pieceId] === slot.id)?.split('|')[1])
    .filter((optionId): optionId is string => Boolean(optionId))
  return (
    <SocketPuzzle
      variant="chain"
      guide={{ icon: 'puzzle', title: 'Arma la respuesta pieza por pieza', summary: props.prompt }}
      zones={slots.map((slot, index) => ({
        id: slot.id,
        title: `${index + 1}. ${slot.label}`,
        detail: slot.prompt,
        image: <PuzzlePieceImage visual={visual} pieceIndex={index} label={`Ilustración: ${slot.label}`} />,
      }))}
      pieces={options.map(({ slot, option }) => ({ id: pieceKey(slot.id, option.id), label: option.label }))}
      solution={Object.fromEntries(
        options.filter(({ option }) => option.recommended).map(({ slot, option }) => [pieceKey(slot.id, option.id), slot.id]),
      )}
      completed={props.completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      trayTitle="Frases"
      holeLabel="Suelta una frase"
      completedLabel="Respuesta construida"
      rejectReason={(pieceId, zoneId) => {
        const match = options.find(({ slot, option }) => pieceKey(slot.id, option.id) === pieceId)
        if (!match) return undefined
        return match.slot.id === zoneId ? match.option.feedback : 'Esa frase pertenece a otra parte de la respuesta.'
      }}
      onPlaced={(placements) => props.onChange(toIds(placements))}
      onSolved={(placements) => props.onCompletion(true, { selected_items: toIds(placements) })}
    />
  )
}
