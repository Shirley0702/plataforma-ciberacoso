import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionOption, InteractionResponse } from '../../types'
import { PuzzlePieceImage } from './PuzzlePieceImage'
import { SocketPuzzle } from './SocketPuzzle'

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

const MESSAGE_ZONE = 'mensaje'

export function DialogueBuilderPuzzle(props: DialogueBuilderPuzzleProps) {
  const { options, visual } = props
  const recommended = options.find((option) => option.recommended)
  const toResponse = (): InteractionResponse => ({
    selected_items: options.map((option) => option.id),
    chosen_option: recommended?.id,
  })
  return (
    <SocketPuzzle
      variant="chat"
      guide={{ icon: 'chat', title: 'Coloca en el chat el mensaje que pone un límite claro', summary: props.prompt }}
      zones={[{
        id: MESSAGE_ZONE,
        title: 'Tu mensaje en el chat',
        detail: 'Conversación simulada: no se envía nada.',
        image: <PuzzlePieceImage visual={visual} pieceIndex={0} label="Ilustración de la conversación" />,
      }]}
      pieces={options.map((option) => ({ id: option.id, label: option.label }))}
      solution={recommended ? { [recommended.id]: MESSAGE_ZONE } : {}}
      completed={props.completed}
      saving={props.saving}
      feedback={props.feedback}
      visual={visual}
      trayTitle="Mensajes posibles"
      holeLabel="Suelta un mensaje"
      completedLabel="Respuesta protectora construida"
      rejectReason={(pieceId) => options.find((option) => option.id === pieceId)?.feedback}
      onSolved={() => {
        const response = toResponse()
        props.onChange(response.selected_items ?? [], response.chosen_option)
        return props.onCompletion(true, response)
      }}
    />
  )
}
