type QuickExitButtonProps = {
  onExit: () => void
  className?: string
}

/** Salida rápida: mismo aspecto, texto y atajo (Esc) en todas las vistas. */
export function QuickExitButton({ onExit, className }: QuickExitButtonProps) {
  return (
    <button
      className={className ? `quick-exit-button ${className}` : 'quick-exit-button'}
      type="button"
      aria-keyshortcuts="Escape"
      title="Sale al instante y borra tu sesión (Esc)"
      onClick={onExit}
    >
      <span className="quick-exit-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="14" height="14">
          <path d="M13 4H6v16h7M10 12h10M17 8.5 20.5 12 17 15.5" />
        </svg>
      </span>
      Salir rápido
      <kbd aria-hidden="true">Esc</kbd>
    </button>
  )
}
