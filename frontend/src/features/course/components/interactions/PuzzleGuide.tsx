import { PuzzleIcon } from '../PuzzleIcon'

interface PuzzleGuideProps {
  icon: string
  title: string
  summary?: string
}

export function PuzzleGuide({ icon, title, summary }: PuzzleGuideProps) {
  return (
    <header className="puzzle-guide">
      <span className="puzzle-guide-icon"><PuzzleIcon name={icon} size={20} /></span>
      <div>
        <strong>{title}</strong>
        {summary && <p>{summary}</p>}
      </div>
    </header>
  )
}
