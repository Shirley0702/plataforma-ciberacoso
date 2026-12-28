import { useCallback, useEffect, useState } from 'react'
import { api, getErrorMessage } from '../../../shared/api/httpClient'
import { LoadErrorNotice } from '../../../shared/components/StateNotice'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import type { OrientationResource } from '../types'

const STEPS = [
  { icon: 'shield', title: 'Ponte a salvo', detail: 'No confrontes' },
  { icon: 'camera', title: 'Guarda pruebas', detail: 'Capturas, enlaces y fechas' },
  { icon: 'group', title: 'Busca a alguien', detail: 'Una persona de confianza' },
  { icon: 'flag', title: 'Reporta', detail: 'En la red o ante una institución' },
]

function iconFor(resource: OrientationResource) {
  if (resource.emergency) return 'phone'
  const name = resource.name.toLowerCase()
  if (name.includes('fiscal')) return 'balance'
  return name.includes('psicol') ? 'support' : 'university'
}

/** «1800-DELITO (335486)» muestra el nombre corto y marca los números. */
const shortPhone = (phone: string) => phone.replace(/\s*\(.*\)$/, '')
const dialNumber = (phone: string) => phone.replace(/[^0-9]/g, '')

export function ResourcesPage() {
  const [resources, setResources] = useState<OrientationResource[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = useCallback(() => {
    setError('')
    setLoading(true)
    api.get<OrientationResource[]>('/resources/')
      .then(({ data }) => setResources(data))
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false))
  }, [])

  useEffect(load, [load])

  // El 9-1-1 ya tiene su franja arriba: no se repite en el directorio.
  const directory = resources.filter((resource) => dialNumber(resource.phone ?? '') !== '911')

  return (
    <div className="page-wrap resources-page">
      <header className="page-header"><h1>Recursos</h1></header>

      <section className="sos-strip" aria-labelledby="emergency-title">
        <span className="sos-icon" aria-hidden="true"><PuzzleIcon name="phone" size={20} /></span>
        <div>
          <h2 id="emergency-title">¿Peligro ahora?</h2>
          <p>Ve a un lugar seguro y llama al ECU 911, atienden las 24 horas.</p>
        </div>
        <a className="btn" href="tel:911">Llamar 9-1-1</a>
      </section>

      <section aria-labelledby="route-title">
        <h2 id="route-title">Qué hacer</h2>
        <ol className="help-steps">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="help-step-icon" aria-hidden="true"><PuzzleIcon name={step.icon} size={24} /></span>
              <strong>{index + 1}. {step.title}</strong>
              <span>{step.detail}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="official-title">
        <h2 id="official-title">Ayuda oficial en Ecuador</h2>
        {loading && <div className="skeleton-block" role="status" aria-label="Cargando recursos" />}
        {error && <LoadErrorNotice message={error} onRetry={load} />}
        <div className="help-directory">
          {directory.map((resource) => (
            <article key={resource.id}>
              <header>
                <span aria-hidden="true"><PuzzleIcon name={iconFor(resource)} size={20} /></span>
                <h3>{resource.name}</h3>
              </header>
              <p>{resource.description}</p>
              <div className="help-actions">
                {resource.phone && (
                  <a
                    className="btn btn-primary"
                    href={`tel:${dialNumber(resource.phone)}`}
                    aria-label={`Llamar a ${resource.name}: ${shortPhone(resource.phone)}`}
                  >
                    <PuzzleIcon name="phone" size={14} /> {shortPhone(resource.phone)}
                  </a>
                )}
                {resource.url && (
                  <a
                    className="btn btn-outline-primary"
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Sitio de ${resource.name} (se abre en otra pestaña)`}
                  >
                    Sitio <PuzzleIcon name="external" size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <p className="help-note">CiberSegura orienta: no envía denuncias ni reemplaza la atención psicológica.</p>
    </div>
  )
}
