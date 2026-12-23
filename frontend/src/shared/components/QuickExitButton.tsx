import { useNavigate } from 'react-router-dom'

type QuickExitButtonProps = {
  className?: string
}

/** Salida rápida: vuelve al Inicio de la plataforma sin cerrar la sesión. */
export function QuickExitButton({ className }: QuickExitButtonProps) {
  const navigate = useNavigate()

  return (
    <button
      className={className ? `quick-exit-button ${className}` : 'quick-exit-button'}
      type="button"
      title="Volver al inicio"
      onClick={() => navigate('/inicio')}
    >
      <span className="quick-exit-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="14" height="14">
          <path d="M13 4H6v16h7M10 12h10M17 8.5 20.5 12 17 15.5" />
        </svg>
      </span>
      Salir rápido
    </button>
  )
}
