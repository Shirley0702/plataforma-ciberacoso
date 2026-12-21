import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionCard, InteractionResponse } from '../../types'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { SocketPuzzle } from './SocketPuzzle'

interface VisualCaseLabProps {
  cards: InteractionCard[]
  answers: Record<string, string>
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onChange: (answers: Record<string, string>) => void
  onCompletion: (completed: boolean, responseOverride?: InteractionResponse) => Promise<void>
}

const pieceKey = (cardId: string, optionId: string) => `${cardId}|${optionId}`

function toAnswers(placements: Record<string, string>) {
  return Object.fromEntries(Object.entries(placements).map(([pieceId, cardId]) => [cardId, pieceId.split('|')[1]]))
}

export function VisualCaseLab(props: VisualCaseLabProps) {
  const { cards, visual } = props
  const options = cards.flatMap((card) => card.options.map((option) => ({ card, option })))
  const solution = Object.fromEntries(
    options.filter(({ option }) => option.recommended).map(({ card, option }) => [pieceKey(card.id, option.id), card.id]),
  )
  return (
    <SocketPuzzle
      variant="scenes"
      guide={{ icon: 'target', title: 'Encaja la mejor decisión en cada situación', summary: props.prompt }}
      zones={cards.map((card, index) => ({
        id: card.id,
        title: card.title,
        detail: card.prompt,
        image: <PuzzlePieceImage visual={visual} pieceIndex={index} label={`Ilustración: ${card.title}`} />,
      }))}
      pieces={options.map(({ card, option }) => ({ id: pieceKey(card.id, option.id), label: option.label }))}
      solution={solution}
      completed={props.completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      trayTitle="Decisiones"
      holeLabel="Suelta una decisión"
      completedLabel="Laboratorio resuelto"
      rejectReason={(pieceId, zoneId) => {
        const match = options.find(({ card, option }) => pieceKey(card.id, option.id) === pieceId)
        if (!match) return undefined
        return match.card.id === zoneId ? match.option.feedback : 'Esa decisión pertenece a otra situación.'
      }}
      onPlaced={(placements) => props.onChange(toAnswers(placements))}
      onSolved={(placements) => props.onCompletion(true, { classifications: toAnswers(placements) })}
    />
  )
}
