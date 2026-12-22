import { useState, type CSSProperties } from 'react'
import { AnimationPauseButton } from './AnimationPauseButton'

export type ShieldPieceName = 'full_name' | 'birth_date' | 'email' | 'password' | 'confirm_password' | 'accepted_terms'

type ShieldPiece = {
  name: ShieldPieceName
  icon: string
  color: string
  /** Lugar que ocupa en la órbita mientras el dato falta. */
  angle: number
  /** Centro de su hueco en el escudo (viewBox 100 × 116). */
  slot: [number, number]
  /** Contorno con lengüetas; el borde exterior lo recorta el escudo. */
  path: string
}

export const FIELD_ICONS: Record<ShieldPieceName, string> = {
  full_name: 'M8 8a4 4 0 1 0 8 0 4 4 0 0 0-8 0M4.5 20.5a7.5 7.5 0 0 1 15 0',
  birth_date: 'M6 5h12a2.5 2.5 0 0 1 2.5 2.5v10A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5v-10A2.5 2.5 0 0 1 6 5M3.5 10h17M8 3v4M16 3v4',
  email: 'M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3M4 7.5l8 6 8-6',
  password: 'M7.5 11h9a2.5 2.5 0 0 1 2.5 2.5v4a2.5 2.5 0 0 1-2.500 2.5h-9A2.5 2.5 0 0 1 5 17.5v-4A2.5 2.5 0 0 1 7.5 11M8 11V8a4 4 0 0 1 8 0v3',
  confirm_password: 'M4 15.500a4 4 0 1 0 8 0 4 4 0 0 0-8 0M11 12.700 20 4M16.500 7.500l3 3',
  accepted_terms: 'M12 20.5S3.500 15.500 3.500 9.300A4.600 4.600 0 0 1 12 6.800a4.600 4.600 0 0 1 8.500 2.500c0 6.200-8.500 11.200-8.500 11.200Z',
}

const SHIELD = 'M50 3 95 19v36c0 28-18 48-45 58C23 103 5 83 5 55V19Z'
const PIECES: ShieldPiece[] = [
  { name: 'full_name', icon: FIELD_ICONS.full_name, color: '#7c3aed', angle: 215, slot: [28, 27], path: 'M0 0H50V22.500a4.600 4.600 0 1 1 0 7V41H31.500a4.600 4.600 0 1 1-7 0H0Z' },
  { name: 'birth_date', icon: FIELD_ICONS.birth_date, color: '#d97706', angle: 325, slot: [73, 25], path: 'M100 0H50V22.500a4.600 4.600 0 1 1 0 7V41H68.500a4.600 4.600 0 1 1 7 0H100Z' },
  { name: 'email', icon: FIELD_ICONS.email, color: '#059669', angle: 165, slot: [26, 58], path: 'M0 41H24.500a4.600 4.600 0 1 0 7 0H50V53.500a4.600 4.600 0 1 0 0 7V74H33.500a4.600 4.600 0 1 0-7 0H0Z' },
  { name: 'password', icon: FIELD_ICONS.password, color: '#6d28d9', angle: 20, slot: [73, 57], path: 'M100 41H75.500a4.600 4.600 0 1 0-7 0H50V53.500a4.600 4.600 0 1 0 0 7V74H66.500a4.600 4.600 0 1 0 7 0H100Z' },
  { name: 'confirm_password', icon: FIELD_ICONS.confirm_password, color: '#0891b2', angle: 110, slot: [36, 86], path: 'M0 74H26.500a4.600 4.600 0 1 1 7 0H50V86.500a4.600 4.600 0 1 1 0 7V116H0Z' },
  { name: 'accepted_terms', icon: FIELD_ICONS.accepted_terms, color: '#db2777', angle: 65, slot: [66, 88], path: 'M100 74H73.500a4.600 4.600 0 1 1-7 0H50V86.500a4.600 4.600 0 1 1 0 7V116H100Z' },
]

type ShieldBuilderProps = {
  /** Datos ya correctos: su pieza encaja en el escudo. */
  placed: ShieldPieceName[]
  /** Campo que se está llenando: su pieza se resalta. */
  active?: ShieldPieceName | null
  /** Dígitos del código (0 a 6): trazan la marca de verificación. */
  codeDigits?: number
  verified?: boolean
}

/** Portada del registro: cada dato correcto coloca una pieza del escudo. Es decorativa; el avance se anuncia en el formulario. */
export function ShieldBuilder({ placed, active, codeDigits, verified = false }: ShieldBuilderProps) {
  const [paused, setPaused] = useState(false)
  const checking = codeDigits !== undefined
  const classes = ['login-shield', 'shield-builder', paused && 'is-paused', checking && 'is-checking', verified && 'is-verified']

  return (
    <div className={classes.filter(Boolean).join(' ')}>
      <div className="login-orbit" aria-hidden="true">
        <span className="login-glow" style={{ opacity: 0.35 + placed.length * 0.11 }} />
        <div className="login-ring is-outer" />
        <div className="login-ring is-inner" />
        {verified && <span className="shield-burst" />}
        <svg className="shield-board" viewBox="-2 0 104 116">
          <defs>
            <linearGradient id="shield-builder-fill" gradientUnits="userSpaceOnUse" x1="5" y1="3" x2="95" y2="113">
              <stop stopColor="#a78bfa" />
              <stop offset=".55" stopColor="#6d28d9" />
              <stop offset="1" stopColor="#0891b2" />
            </linearGradient>
            <clipPath id="shield-builder-clip"><path d={SHIELD} /></clipPath>
          </defs>
          <path className="shield-base" d={SHIELD} />
          <g clipPath="url(#shield-builder-clip)">
            {PIECES.map(({ name, path }) => (
              <path className={`shield-gap${active === name ? ' is-active' : ''}`} d={path} key={name} />
            ))}
            {PIECES.map(({ name, path }) => (
              <path className={`shield-piece${placed.includes(name) ? ' is-placed' : ''}`} d={path} key={name} />
            ))}
          </g>
          <path className="shield-outline" d={SHIELD} />
          {checking && (
            <>
              <path className="shield-check-guide" d="m30 58 14 14 28-30" />
              <path className="shield-check" d="m30 58 14 14 28-30" pathLength={6} style={{ strokeDashoffset: 6 - codeDigits }} />
            </>
          )}
        </svg>
        <div className="shield-tiles">
          {PIECES.map(({ name, icon, color, angle, slot }) => (
            <span
              className={`shield-tile${placed.includes(name) ? ' is-placed' : ''}${active === name ? ' is-active' : ''}`}
              key={name}
              style={{
                '--angle': `${angle}deg`,
                '--icon-color': color,
                '--slot-x': (slot[0] - 50) / 100,
                '--slot-y': (slot[1] - 58) / 100,
              } as CSSProperties}
            >
              <svg viewBox="0 0 24 24"><path d={icon} /></svg>
            </span>
          ))}
        </div>
      </div>
      <AnimationPauseButton paused={paused} onToggle={() => setPaused((current) => !current)} />
    </div>
  )
}

export const ALL_SHIELD_PIECES = PIECES.map(({ name }) => name)
