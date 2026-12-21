import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionCategory, InteractionItem, InteractionResponse } from '../../types'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { SocketPuzzle } from './SocketPuzzle'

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

export function ClassificationPuzzle(props: ClassificationPuzzleProps) {
  const { categories, items, visual } = props
  const solution = Object.fromEntries(items.filter((item) => item.category).map((item) => [item.id, item.category as string]))
  return (
    <SocketPuzzle
      variant="groups"
      guide={{ icon: 'group', title: 'Lleva cada tarjeta a su grupo', summary: props.prompt.replace(/:$/, '.') }}
      zones={categories.map((category) => ({
        id: category.id,
        title: category.label,
        detail: category.description,
        capacity: items.filter((item) => item.category === category.id).length,
      }))}
      pieces={items.map((item, index) => ({
        id: item.id,
        label: item.label,
        image: <PuzzlePieceImage visual={visual} pieceIndex={index} label={`Ilustración: ${item.label}`} />,
      }))}
      solution={solution}
      completed={props.completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      trayTitle="Tarjetas"
      holeLabel="Suelta una tarjeta"
      completedLabel="Tablero clasificado"
      rejectReason={(pieceId) => items.find((item) => item.id === pieceId)?.detail}
      hintFor={categories.length < 3 ? (pieceId) => items.find((item) => item.id === pieceId)?.detail : undefined}
      onPlaced={(placements) => props.onChange(placements)}
      onSolved={(placements) => props.onCompletion(true, { classifications: placements })}
    />
  )
}
