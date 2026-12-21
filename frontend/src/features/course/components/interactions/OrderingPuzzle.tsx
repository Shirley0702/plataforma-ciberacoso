import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionItem } from '../../types'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { SocketPuzzle } from './SocketPuzzle'

interface OrderingPuzzleProps {
  items: InteractionItem[]
  orderedItemIds: string[]
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  privacyNote?: string
  saving: boolean
  onChange: (itemIds: string[]) => void
  onCompletion: (completed: boolean, itemIds?: string[]) => Promise<void>
}

const slotZoneId = (index: number) => `paso-${index}`

export function OrderingPuzzle({ items, prompt, visual, completed, feedback, privacyNote, saving, onChange, onCompletion }: OrderingPuzzleProps) {
  const toIds = (placements: Record<string, string>) => items
    .map((_, index) => Object.keys(placements).find((itemId) => placements[itemId] === slotZoneId(index)))
    .filter((itemId): itemId is string => Boolean(itemId))
  return (
    <SocketPuzzle
      variant="route"
      guide={{ icon: 'sequence', title: 'Arma la ruta paso a paso', summary: prompt }}
      zones={items.map((_, index) => ({
        id: slotZoneId(index),
        title: `Paso ${index + 1}`,
        image: <PuzzlePieceImage visual={visual} pieceIndex={index} label={`Ilustración del paso ${index + 1}`} />,
      }))}
      pieces={items.map((item) => ({ id: item.id, label: item.label }))}
      solution={Object.fromEntries(items.map((item, index) => [item.id, slotZoneId(index)]))}
      completed={completed}
      saving={saving}
      feedback={feedback}
      visual={visual}
      before={privacyNote ? <p className="interaction-privacy"><strong>Cuida tu privacidad:</strong> {privacyNote}</p> : undefined}
      trayTitle="Acciones"
      holeLabel="Suelta una acción"
      completedLabel="Ruta completa"
      rejectReason={(itemId, zoneId) => {
        const expected = items.findIndex((item) => item.id === itemId)
        const placed = Number(zoneId.replace('paso-', ''))
        const item = items[expected]
        if (!item) return undefined
        return expected < placed
          ? `«${item.label}» va antes en la ruta.`
          : `«${item.label}» va después en la ruta.`
      }}
      onPlaced={(placements) => onChange(toIds(placements))}
      onSolved={(placements) => onCompletion(true, toIds(placements))}
    />
  )
}
