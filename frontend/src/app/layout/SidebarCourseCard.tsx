import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { api } from '../../shared/api/httpClient'
import type { CourseUnit } from '../../features/course/types'
import { getCourseMarkClass } from '../../features/course/config/courseThemes'
import { courseProgress } from '../../features/course/utils/courseProgress'

interface CourseSummary {
  slug: string
  title: string
  position: number
  total: number
  percentage: number
  finished: boolean
}

function summarize(units: CourseUnit[]): CourseSummary | null {
  if (!units.length) return null
  const currentIndex = units.findIndex((unit) => !unit.certificate)
  const index = currentIndex === -1 ? units.length - 1 : currentIndex
  const unit = units[index]
  return {
    slug: unit.slug,
    title: unit.title,
    position: index + 1,
    total: units.length,
    finished: currentIndex === -1,
    percentage: courseProgress(unit).percentage,
  }
}

interface SidebarCourseCardProps {
  refreshKey: string
  onNavigate: () => void
}

export function SidebarCourseCard({ refreshKey, onNavigate }: SidebarCourseCardProps) {
  const [summary, setSummary] = useState<CourseSummary | null>(null)

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const response = await api.get<CourseUnit[]>('/courses/units/')
        if (active) setSummary(Array.isArray(response?.data) ? summarize(response.data) : null)
      } catch {
        if (active) setSummary(null)
      }
    }
    void load()
    return () => { active = false }
  }, [refreshKey])

  if (!summary) return null

  return (
    <NavLink
      className={`sidebar-course-card ${summary.finished ? '' : getCourseMarkClass(summary.slug)}`}
      to="/curso"
      onClick={onNavigate}
    >
      <small>{summary.finished ? 'Ruta completa' : `Tu curso · ${summary.position} de ${summary.total}`}</small>
      <strong>{summary.finished ? (summary.total === 1 ? '1 curso aprobado' : `${summary.total} cursos aprobados`) : summary.title}</strong>
      <span className="sidebar-course-bar" aria-hidden="true">
        <span style={{ width: `${summary.percentage}%` }} />
      </span>
      <span className="sidebar-course-footer">
        <span>{summary.percentage}%</span>
        <span className="sidebar-course-continue">
          {summary.finished ? 'Repasar' : summary.percentage === 0 ? 'Empezar' : 'Continuar'}
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="m10 7 5 5-5 5" /></svg>
        </span>
      </span>
    </NavLink>
  )
}
