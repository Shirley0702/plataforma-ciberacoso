import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { LoadingScreen } from '../../../shared/components/LoadingScreen'
import { SessionUnavailable } from './SessionUnavailable'
import { useAuth } from '../context/AuthContext'

export function ProtectedRoute() {
  const { user, loading, restoreError, restoreSession } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingScreen />
  if (restoreError) return <SessionUnavailable message={restoreError} onRetry={() => void restoreSession()} />
  if (!user) return <Navigate to="/acceso" replace state={{ from: location }} />
  return <Outlet />
}
