import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { api } from '../../shared/api/httpClient'
import type { CourseUnit } from '../../features/course/types'

interface CourseSummary {
  title: string
  position: number
  total: number
  percentage: number
}

function summarize(units: CourseUnit[]): CourseSummary | null {
  if (!units.length) return null
  const currentIndex = units.findIndex((unit) => !unit.certificate)
  const index = currentIndex === -1 ? units.length - 1 : currentIndex
  const unit = units[index]
  const completed = unit.lessons.filter((lesson) => lesson.completed).length
  return {
    title: unit.title,
    position: index + 1,
    total: units.length,
    percentage: unit.lessons.length ? Math.round(completed / unit.lessons.length * 100) : 0,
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
      className="sidebar-course-card"
      to="/curso"
      state={{ resume: true }}
      aria-label={`Continuar tu curso ${summary.position} de ${summary.total}: ${summary.title}, ${summary.percentage}% completado`}
      onClick={onNavigate}
    >
      <small>Tu curso · {summary.position} de {summary.total}</small>
      <strong>{summary.title}</strong>
      <span className="sidebar-course-bar" aria-hidden="true">
        <span style={{ width: `${summary.percentage}%` }} />
      </span>
      <span className="sidebar-course-footer" aria-hidden="true">
        <span>{summary.percentage}%</span>
        <span className="sidebar-course-continue">
          Continuar
          <svg viewBox="0 0 24 24" width="14" height="14"><path d="m10 7 5 5-5 5" /></svg>
        </span>
      </span>
    </NavLink>
  )
}
