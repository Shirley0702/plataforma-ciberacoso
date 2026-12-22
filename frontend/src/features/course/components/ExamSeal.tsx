import type { CSSProperties, ReactNode } from 'react'

export type SealSegment = 'empty' | 'answered' | 'current' | 'correct' | 'missed'

interface ExamSealProps {
  segments: SealSegment[]
  label: string
  children: ReactNode
  /** Entrada escalonada, para revelar el resultado tramo a tramo. */
  reveal?: boolean
}

const GAP = 3.2
const LENGTH = 100

/** Sello del certificado: se completa con un tramo por pregunta. */
export function ExamSeal({ segments, label, children, reveal = false }: ExamSealProps) {
  const size = LENGTH / segments.length
  return (
    <div className={`exam-seal ${reveal ? 'is-revealing' : ''}`} role="img" aria-label={label}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        {segments.map((segment, index) => (
          <circle
            key={index}
            className={`is-${segment}`}
            style={{ '--segment': index } as CSSProperties}
            cx="50"
            cy="50"
            r="44"
            pathLength={LENGTH}
            strokeDasharray={`${size - GAP / 2} ${LENGTH - size + GAP / 2}`}
            strokeDashoffset={-(index * size + GAP / 4)}
          />
        ))}
      </svg>
      <div className="exam-seal-core" aria-hidden="true">{children}</div>
    </div>
  )
}
