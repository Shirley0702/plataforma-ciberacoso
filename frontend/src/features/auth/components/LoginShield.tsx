import { useState, type CSSProperties } from 'react'

const ICONS = {
  chat: 'M4 5h16v11H10l-5 4v-4H4ZM8 9h8M8 12h5',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4ZM8.5 13a3.5 3.5 0 1 0 7 0 3.5 3.5 0 0 0-7 0',
  people: 'M5.5 8a3.5 3.5 0 1 0 7 0 3.5 3.5 0 0 0-7 0M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5a6 6 0 0 1 3.5 5.5',
  alert: 'M6 17V11a6 6 0 0 1 12 0v6l2 2H4ZM10 21.5h4',
  heart: 'M12 20.5S3.5 15.5 3.5 9.3A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.5c0 6.2-8.5 11.2-8.5 11.200Z',
  lock: 'M7.5 11h9A2.5 2.5 0 0 1 19 13.500v4a2.5 2.5 0 0 1-2.5 2.500h-9A2.5 2.5 0 0 1 5 17.500v-4A2.5 2.5 0 0 1 7.5 11M8 11V8a4 4 0 0 1 8 0v3',
  mail: 'M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3M4 7.500l8 6 8-6',
} as const

type Orbiter = { icon: keyof typeof ICONS; angle: number; color: string }

const OUTER: Orbiter[] = [
  { icon: 'chat', angle: 20, color: '#e11d48' },
  { icon: 'camera', angle: 110, color: '#0891b2' },
  { icon: 'people', angle: 215, color: '#7c3aed' },
  { icon: 'alert', angle: 300, color: '#d97706' },
]
const INNER: Orbiter[] = [
  { icon: 'heart', angle: 0, color: '#db2777' },
  { icon: 'lock', angle: 125, color: '#6d28d9' },
  { icon: 'mail', angle: 240, color: '#059669' },
]

/** Portada del acceso: un escudo protege lo que circula a su alrededor. Es decorativa y se puede pausar. */
export function LoginShield() {
  const [paused, setPaused] = useState(false)

  return (
    <div className={`login-shield${paused ? ' is-paused' : ''}`}>
      <div className="login-orbit" aria-hidden="true">
        <span className="login-glow" />
        <Ring name="outer" orbiters={OUTER} />
        <Ring name="inner" orbiters={INNER} />
        <svg className="login-shield-mark" viewBox="0 0 100 116">
          <defs>
            <linearGradient id="login-shield-fill" x2="1" y2="1">
              <stop stopColor="#a78bfa" />
              <stop offset=".55" stopColor="#6d28d9" />
              <stop offset="1" stopColor="#0891b2" />
            </linearGradient>
          </defs>
          <path d="M50 3 95 19v36c0 28-18 48-45 58C23 103 5 83 5 55V19Z" fill="url(#login-shield-fill)" />
          <path d="M50 3 5 19v36c0 28 18 48 45 58Z" fill="#fff" fillOpacity=".15" />
          <path className="login-shield-check" d="m30 58 14 14 28-30" />
        </svg>
      </div>
      <button
        className="login-pause"
        type="button"
        aria-label={paused ? 'Reanudar animación' : 'Pausar animación'}
        onClick={() => setPaused((current) => !current)}
      >
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path d={paused ? 'M8 5.5v13l10.5-6.5Z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'} />
        </svg>
      </button>
    </div>
  )
}

function Ring({ name, orbiters }: { name: 'outer' | 'inner'; orbiters: Orbiter[] }) {
  return (
    <div className={`login-ring is-${name}`}>
      {orbiters.map(({ icon, angle, color }) => (
        <span className="login-orbiter" key={icon} style={{ '--angle': `${angle}deg`, '--icon-color': color } as CSSProperties}>
          <span>
            <svg viewBox="0 0 24 24"><path d={ICONS[icon]} /></svg>
          </span>
        </span>
      ))}
    </div>
  )
}
