import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionItem } from '../../types'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { SocketPuzzle } from './SocketPuzzle'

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

const pieceKey = (itemId: string) => `explicacion|${itemId}`
const itemOf = (pieceId: string) => pieceId.split('|')[1]

function toMatches(placements: Record<string, string>) {
  return Object.fromEntries(Object.entries(placements).map(([pieceId, zoneId]) => [zoneId, itemOf(pieceId)]))
}

export function MatchingPuzzle({ items, prompt, visual, completed, feedback, saving, onChange, onCompletion }: MatchingPuzzleProps) {
  return (
    <SocketPuzzle
      variant="signals"
      guide={{ icon: 'connect', title: 'Encaja cada explicación junto a su señal', summary: prompt }}
      zones={items.map((item, index) => ({
        id: item.id,
        title: item.label,
        image: <PuzzlePieceImage visual={visual} pieceIndex={index} label={`Ilustración de la señal: ${item.label}`} />,
      }))}
      pieces={items.map((item) => ({ id: pieceKey(item.id), label: item.detail ?? item.label }))}
      solution={Object.fromEntries(items.map((item) => [pieceKey(item.id), item.id]))}
      completed={completed}
      saving={saving}
      feedback={feedback}
      visual={visual}
      trayTitle="Explicaciones"
      holeLabel="Suelta una explicación"
      completedLabel="Señales conectadas"
      rejectReason={(_pieceId, zoneId) => {
        const clue = items.find((item) => item.id === zoneId)
        return clue ? `Lo que explica «${clue.label}» es otra pieza.` : undefined
      }}
      onPlaced={(placements) => onChange(toMatches(placements))}
      onSolved={(placements) => onCompletion(true, toMatches(placements))}
    />
  )
}
