export function AnimationPauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      className="login-pause"
      type="button"
      aria-label={paused ? 'Reanudar animación' : 'Pausar animación'}
      onClick={onToggle}
    >
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
        <path d={paused ? 'M8 5.5v13l10.5-6.5Z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'} />
      </svg>
    </button>
  )
}
