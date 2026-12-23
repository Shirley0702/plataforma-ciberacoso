import { LoadErrorNotice } from '../../../shared/components/StateNotice'

/** Sin conexión no se cierra la sesión: se ofrece reintentar en la misma página. */
export function SessionUnavailable({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <main className="loading-screen session-unavailable">
      <h1 className="visually-hidden">CiberSegura</h1>
      <LoadErrorNotice message={message} onRetry={onRetry} />
    </main>
  )
}
