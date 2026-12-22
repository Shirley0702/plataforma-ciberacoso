import type { ReactNode } from 'react'

const ICONS = {
  offline: <path d="M4 4l16 16M8.5 15.5a5 5 0 0 1 7 0M5 12a10 10 0 0 1 4.5-2.6M14.5 9.4A10 10 0 0 1 19 12M12 19h.01" />,
  start: <><path d="M9 4h6v3H9z" /><path d="M9 5H6v16h12V5h-3M9 13l2 2 4-4" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
}

interface StateNoticeProps {
  icon: keyof typeof ICONS
  title: string
  children?: ReactNode
  action?: ReactNode
  /** Un fallo se anuncia al instante; un requisito pendiente no es un error. */
  isError?: boolean
}

/** Aviso centrado para vistas que todavía no tienen contenido que mostrar. */
export function StateNotice({ icon, title, children, action, isError = false }: StateNoticeProps) {
  return (
    <section className={`state-notice ${isError ? 'is-error' : ''}`} role={isError ? 'alert' : undefined}>
      <span className="state-notice-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="26" height="26">{ICONS[icon]}</svg>
      </span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      {action}
    </section>
  )
}

export function LoadErrorNotice({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <StateNotice
      icon="offline"
      title="No pudimos cargar esta página"
      isError
      action={<button className="btn btn-primary" type="button" onClick={onRetry}>Reintentar</button>}
    >
      {message}
    </StateNotice>
  )
}
