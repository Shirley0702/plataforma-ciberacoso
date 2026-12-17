import { PuzzleIcon } from '../PuzzleIcon'

interface PuzzleGuideProps {
  icon: string
  title: string
  summary: string
  /** Se conservan por compatibilidad; la guía ya no muestra pasos para no recargar la actividad. */
  steps?: string[]
  completion?: string
}

export function PuzzleGuide({ icon, title, summary }: PuzzleGuideProps) {
  return (
    <header className="puzzle-guide">
      <span className="puzzle-guide-icon"><PuzzleIcon name={icon} size={20} /></span>
      <div>
        <strong>{title}</strong>
        <p>{summary}</p>
      </div>
    </header>
  )
}
