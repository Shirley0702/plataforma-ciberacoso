import { useState } from 'react'
import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import type { InteractionCard } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'
import { PuzzleGuide } from './PuzzleGuide'
import { PuzzlePieceImage } from './PuzzlePieceImage'

interface GuidedExplorationProps {
  cards: InteractionCard[]
  prompt: string
  visual: CoursePuzzleVisual
  completed: boolean
  feedback?: string
  saving: boolean
  onCompletion: (completed: boolean) => Promise<void>
}

export function GuidedExploration({
  cards,
  prompt,
  visual,
  completed,
  feedback,
  saving,
  onCompletion,
}: GuidedExplorationProps) {
  const [discoveredIndexes, setDiscoveredIndexes] = useState<number[]>([])
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const visibleIndexes = completed ? cards.map((_, index) => index) : discoveredIndexes

  const discoverSignal = (index: number) => {
    if (completed || saving) return
    setActiveIndex(index)
    if (visibleIndexes.includes(index)) return
    const nextIndexes = [...visibleIndexes, index]
    setDiscoveredIndexes(nextIndexes)
    if (nextIndexes.length === cards.length) void onCompletion(true)
  }

  return (
    <div className="guided-exploration signal-hunt-puzzle">
      <PuzzleGuide
        icon="target"
        title="Abre las escenas y reúne las pistas"
        summary={prompt}
        steps={[
          'Observa cada fragmento ilustrado.',
          'Abre las tarjetas para descubrir qué señal representa.',
          'Compara las pistas reunidas en tu cuaderno.',
        ]}
        completion={`abras las ${cards.length} escenas y comprendas sus pistas.`}
      />

      <div className="signal-hunt-layout">
        <section className="visual-clue-grid" aria-label="Escenas con pistas por descubrir">
          {cards.map((card, index) => {
            const discovered = visibleIndexes.includes(index)
            const active = activeIndex === index
            return (
              <button
                className={`visual-clue-card ${discovered ? 'discovered' : ''} ${active ? 'active' : ''}`}
                type="button"
                aria-label={`${discovered ? 'Revisar' : 'Descubrir'} señal ${index + 1}: ${card.title}`}
                aria-pressed={active}
                disabled={completed || saving}
                onClick={() => discoverSignal(index)}
                key={card.title}
              >
                <PuzzlePieceImage
                  visual={visual}
                  pieceIndex={index}
                  label={`Escena ${index + 1} de ${cards.length}: ${card.title}`}
                />
                <span className="visual-clue-number">
                  {discovered ? <PuzzleIcon name="check" size={17} /> : index + 1}
                </span>
                <span className="visual-clue-copy">
                  <small>{discovered ? 'Pista descubierta' : 'Escena por investigar'}</small>
                  <strong>{discovered ? card.title : `Abrir escena ${index + 1}`}</strong>
                </span>
              </button>
            )
          })}
          <p className="puzzle-video-cue"><PuzzleIcon name="play" size={16} /> Recuerda el video: {visual.videoCue}</p>
        </section>

        <aside className="signal-notebook" aria-live="polite">
          <div className="signal-notebook-header">
            <div>
              <span>Cuaderno de hallazgos</span>
              <strong>{visibleIndexes.length} de {cards.length}</strong>
            </div>
            <progress value={visibleIndexes.length} max={Math.max(cards.length, 1)}>
              {visibleIndexes.length} de {cards.length}
            </progress>
          </div>
          <ol>
            {cards.map((card, index) => {
              const discovered = visibleIndexes.includes(index)
              return (
                <li className={discovered ? 'revealed' : ''} key={card.title}>
                  <span>{discovered ? <PuzzleIcon name="clue" size={19} /> : index + 1}</span>
                  <div>
                    <strong>{discovered ? card.title : `Señal ${index + 1} por descubrir`}</strong>
                    <p>{discovered ? card.body : 'Abre la escena ilustrada correspondiente para revelar esta pista.'}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </aside>
      </div>

      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
      {completed && (
        <p className="puzzle-completed" role="status"><PuzzleIcon name="check" size={16} /> Señales descubiertas</p>
      )}
    </div>
  )
}
