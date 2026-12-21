import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionItem, InteractionResponse } from '../../types'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { SocketPuzzle } from './SocketPuzzle'

interface ToolkitPuzzleProps {
  items: InteractionItem[]
  selectedItemIds: string[]
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (itemIds: string[]) => void
  onCompletion: (completed: boolean, response?: InteractionResponse) => Promise<void>
}

const KIT_ZONE = 'kit'

export function ToolkitPuzzle(props: ToolkitPuzzleProps) {
  const { items, visual } = props
  const recommended = items.filter((item) => item.recommended)
  const toIds = (placements: Record<string, string>) => items.map((item) => item.id).filter((itemId) => placements[itemId])
  return (
    <SocketPuzzle
      variant="kit"
      guide={{ icon: 'shield', title: 'Llena la mochila solo con lo que sirve', summary: props.prompt.replace(/:$/, '.') }}
      zones={[{
        id: KIT_ZONE,
        title: 'Mochila',
        detail: `Tiene ${recommended.length} espacios: no cabe todo.`,
        capacity: recommended.length,
      }]}
      pieces={items.map((item, index) => ({
        id: item.id,
        label: item.label,
        image: <PuzzlePieceImage visual={visual} pieceIndex={index} label={`Ilustración: ${item.label}`} />,
      }))}
      solution={Object.fromEntries(recommended.map((item) => [item.id, KIT_ZONE]))}
      completed={props.completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      trayTitle="Herramientas"
      holeLabel="Suelta una herramienta"
      completedLabel="Kit construido"
      rejectReason={(pieceId) => items.find((item) => item.id === pieceId)?.detail}
      onPlaced={(placements) => props.onChange(toIds(placements))}
      onSolved={(placements) => props.onCompletion(true, { selected_items: toIds(placements) })}
    />
  )
}
