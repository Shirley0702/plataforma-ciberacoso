import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { LoadingScreen } from '../../../shared/components/LoadingScreen'
import { SessionUnavailable } from './SessionUnavailable'
import { useAuth } from '../context/AuthContext'

interface RequestedPage {
  from?: { pathname: string; search?: string }
}

/** Vistas de acceso: con la sesión abierta se vuelve a la página que se había pedido. */
export function PublicRoute() {
  const { user, loading, restoreError, restoreSession } = useAuth()
  const requested = (useLocation().state as RequestedPage | null)?.from

  if (loading) return <LoadingScreen />
  if (restoreError) return <SessionUnavailable message={restoreError} onRetry={() => void restoreSession()} />
  if (user) return <Navigate to={requested ? `${requested.pathname}${requested.search ?? ''}` : '/inicio'} replace />
  return <Outlet />
}
