import { Link } from 'react-router-dom'
import { useAuth } from '../../features/auth/context/AuthContext'
import { StateNotice } from '../../shared/components/StateNotice'
import { usePageTitle } from '../../shared/hooks/usePageTitle'

export function NotFoundPage() {
  const { user } = useAuth()
  usePageTitle('Página no encontrada')

  return (
    <main className="not-found">
      <h1 className="visually-hidden">Página no encontrada</h1>
      <strong className="not-found-code" aria-hidden="true">404</strong>
      <StateNotice
        icon="search"
        title="Esta página no existe"
        action={(
          <Link className="btn btn-primary" to={user ? '/inicio' : '/acceso'}>
            {user ? 'Ir al inicio' : 'Iniciar sesión'}
          </Link>
        )}
      >
        Revisa la dirección o vuelve a un lugar conocido.
      </StateNotice>
    </main>
  )
}
