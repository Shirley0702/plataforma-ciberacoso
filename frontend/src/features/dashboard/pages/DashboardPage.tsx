import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { api, getErrorMessage } from '../../../shared/api/httpClient'
import { LoadErrorNotice } from '../../../shared/components/StateNotice'
import { LoadingScreen } from '../../../shared/components/LoadingScreen'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import { getCourseMarkClass } from '../../course/config/courseThemes'
import type { CourseUnit } from '../../course/types'
import { summarizeHome } from '../../home/utils/homeSummary'
import type { DashboardData } from '../types'

const dateFormatter = new Intl.DateTimeFormat('es-EC', { dateStyle: 'medium' })

function priorityLabel(priority: number | null) {
  if (priority === 1) return 'Prioridad 1'
  if (priority === 2) return 'Prioridad 2'
  return 'Preventivo'
}

const delay = (ms: number) => ({ '--enter-delay': `${ms}ms` }) as CSSProperties

export function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [units, setUnits] = useState<CourseUnit[]>([])
  const [error, setError] = useState('')

  const load = useCallback(() => {
    setError('')
    api.get<DashboardData>('/users/dashboard/')
      .then((response) => setData(response.data))
      .catch((requestError) => setError(getErrorMessage(requestError)))
  }, [])

  useEffect(load, [load])

  useEffect(() => {
    if (!data?.diagnostic) return
    api.get<CourseUnit[]>('/courses/units/')
      .then((response) => setUnits(Array.isArray(response.data) ? response.data : []))
      .catch(() => setUnits([]))
  }, [data?.diagnostic])

  if (!data && !error) return <LoadingScreen label="Preparando tu panel…" />
  if (data && !data.diagnostic) return <Navigate to="/inicio" replace />

  const diagnostic = data?.diagnostic
  const summary = summarizeHome(units)
  const preventive = diagnostic?.route_type === 'preventive_general'
  const dimensions = [...(diagnostic?.dimension_profile ?? [])]
    .sort((first, second) => second.percentage - first.percentage)
  const finished = summary.cards.length > 0 && summary.cards.every((card) => card.certified)
  const started = summary.cards.some((card) => card.completed > 0)

  return (
    <div className="page-wrap panel-page">
      <header className="panel-header home-enter">
        <h1>Tu panel</h1>
        {diagnostic && (
          <span className="panel-date">Evaluación del {dateFormatter.format(new Date(diagnostic.created_at))}</span>
        )}
        {diagnostic && <Link className="btn btn-outline-primary panel-repeat" to="/evaluacion">Repetir evaluación</Link>}
        <a className="home-emergency" href="tel:911"><PuzzleIcon name="phone" size={16} /> Peligro: 9-1-1</a>
      </header>

      {error && !data && <LoadErrorNotice message={error} onRetry={load} />}

      {data && diagnostic && (
        <>
          <section className="panel-hero home-enter" style={delay(80)} aria-labelledby="next-step-title">
            <div>
              <span className="panel-hero-tag">
                <PuzzleIcon name="spark" size={14} />
                {finished || preventive ? 'Tu ruta' : (summary.current?.number ?? 1) > 1 ? 'Tu curso actual' : 'Tu primera prioridad'}
              </span>
              <h2 id="next-step-title">
                {finished ? '¡Completaste tu ruta!' : preventive ? 'Tu ruta preventiva está lista'
                  : summary.current?.title ?? diagnostic.suggested_unit.title}
              </h2>
              <Link className="btn btn-primary panel-hero-action" to="/curso">
                {finished ? 'Ver certificados' : started ? 'Continuar' : 'Empezar'} <PuzzleIcon name="chevron-right" size={16} />
              </Link>
            </div>
            {summary.current && (
              <div className="panel-hero-art" aria-hidden="true">
                {summary.current.poster && <img src={summary.current.poster} alt="" />}
                <span>Curso {summary.current.number} de {summary.cards.length} · {summary.current.percentage}%</span>
              </div>
            )}
          </section>

          <div className="panel-grid">
            {dimensions.length > 0 && (
              <section className="panel-card home-enter" style={delay(160)} aria-labelledby="panel-focus-title">
                <h2 id="panel-focus-title">Dónde enfocarte</h2>
                <ul className="panel-dimensions">
                  {dimensions.map((dimension, index) => {
                    const priority = priorityLabel(dimension.priority)
                    return (
                      <li className={getCourseMarkClass(dimension.slug)} key={dimension.unit_id}>
                        <div className="panel-dimension-row">
                          <strong>{dimension.title}</strong>
                          <span className="panel-pill">{priority}</span>
                        </div>
                        <div
                          className="panel-track"
                          role="progressbar"
                          aria-label={`${dimension.title}: ${priority}`}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={dimension.percentage}
                        >
                          <span
                            className="panel-fill"
                            style={{ width: `${dimension.percentage}%`, animationDelay: `${300 + index * 100}ms` }}
                          />
                        </div>
                      </li>
                    )
                  })}
                </ul>
                <p className="panel-note"><PuzzleIcon name="help" size={14} /> Orientativo, no es un diagnóstico.</p>
              </section>
            )}

            <section className="panel-card home-enter" style={delay(240)} aria-labelledby="panel-route-title">
              <h2 id="panel-route-title">Tu ruta</h2>
              <ol className="panel-timeline">
                {(summary.cards.length ? summary.cards : diagnostic.recommended_units.map((unit, index) => ({
                  id: -(index + 1),
                  title: unit.title,
                  slug: unit.slug,
                  number: index + 1,
                  completed: 0,
                  total: 0,
                  percentage: 0,
                  unlocked: index === 0,
                  certified: false,
                }))).map((card) => {
                  const current = summary.current?.id === card.id && !card.certified
                  const state = card.certified ? 'done' : current ? 'current' : card.unlocked ? 'open' : 'locked'
                  return (
                    <li className={`panel-step panel-step-${state} ${getCourseMarkClass(card.slug)}`} key={card.id}>
                      <span className="panel-step-dot" aria-hidden="true">
                        {state === 'done' ? <PuzzleIcon name="check" size={14} />
                          : state === 'locked' ? <PuzzleIcon name="lock" size={13} />
                            : card.number}
                      </span>
                      <div>
                        <strong>{card.title}</strong>
                        <small>
                          {state === 'done' ? 'Completado'
                            : state === 'locked' ? 'Bloqueado'
                              : card.total ? `En curso · ${card.completed} de ${card.total}` : 'Disponible'}
                        </small>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </section>
          </div>

        </>
      )}
    </div>
  )
}
