import { useCallback, useEffect, useState } from 'react'
import { api, getErrorMessage } from '../../../shared/api/httpClient'
import { LoadErrorNotice } from '../../../shared/components/StateNotice'
import { LoadingScreen } from '../../../shared/components/LoadingScreen'
import { useAuth } from '../../auth/context/AuthContext'
import type { DashboardData } from '../../dashboard/types'
import type { CourseUnit } from '../../course/types'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import { HomePanel } from '../components/HomePanel'
import { HomeWelcome } from '../components/HomeWelcome'

export function HomePage() {
  const { user } = useAuth()
  const [dashboard, setDashboard] = useState<DashboardData | null>(null)
  const [units, setUnits] = useState<CourseUnit[]>([])
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setError('')
    try {
      const { data } = await api.get<DashboardData>('/users/dashboard/')
      if (data.diagnostic) {
        const response = await api.get<CourseUnit[]>('/courses/units/')
        setUnits(response.data)
      }
      setDashboard(data)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    }
  }, [])

  useEffect(() => { void load() }, [load])

  if (!dashboard && !error) return <LoadingScreen label="Preparando tu bienvenida…" />

  // Sin datos no se sabe cuánto avanzó: no se le pide empezar de nuevo.
  if (!dashboard) return (
    <div className="page-wrap">
      <h1 className="visually-hidden">Inicio</h1>
      <LoadErrorNotice message={error} onRetry={() => void load()} />
    </div>
  )

  const firstName = user?.full_name?.trim().split(/\s+/)[0]

  return (
    <div className="page-wrap home-page">
      <header className="home-top">
        <h1>{firstName ? `Hola, ${firstName}` : 'Hola'}</h1>
        <a className="home-emergency" href="tel:911"><PuzzleIcon name="phone" size={16} /> Peligro: 9-1-1</a>
      </header>
      {dashboard.diagnostic
        ? <HomePanel diagnostic={dashboard.diagnostic} units={units} />
        : <HomeWelcome />}
    </div>
  )
}
