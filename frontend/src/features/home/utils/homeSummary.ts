import type { CourseUnit } from '../../course/types'

export interface HomeCourseCard {
  id: number
  title: string
  slug: string
  number: number
  poster?: string
  completed: number
  total: number
  percentage: number
  unlocked: boolean
  certified: boolean
}

export interface HomeNextStep {
  title: string
  minutes: number | null
}

export interface HomeSummary {
  cards: HomeCourseCard[]
  current: HomeCourseCard | null
  next: HomeNextStep | null
}

function posterOf(unit: CourseUnit) {
  return unit.lessons.find((lesson) => lesson.interaction_config?.poster_url)?.interaction_config.poster_url
}

export function summarizeHome(units: CourseUnit[]): HomeSummary {
  const cards = units.map((unit, index) => {
    const completed = unit.lessons.filter((lesson) => lesson.completed).length
    return {
      id: unit.id,
      title: unit.title,
      slug: unit.slug,
      number: index + 1,
      poster: posterOf(unit),
      completed,
      total: unit.lessons.length,
      percentage: unit.lessons.length ? Math.round(completed / unit.lessons.length * 100) : 0,
      unlocked: index === 0 || Boolean(units[index - 1]?.certificate),
      certified: Boolean(unit.certificate),
    }
  })
  const currentIndex = units.findIndex((unit) => !unit.certificate)
  const currentUnit = currentIndex === -1 ? null : units[currentIndex]
  const pending = currentUnit?.lessons.find((lesson) => !lesson.completed)
  const next = currentUnit && {
    title: pending?.title ?? 'Evaluación final',
    minutes: pending?.duration_minutes ?? null,
  }
  return {
    cards,
    current: currentIndex === -1 ? null : cards[currentIndex],
    next,
  }
}
