import type { CourseUnit, LearningItem } from '../../course/types'
import { buildCourseModules, getActivityPosition, INTERACTION_SHORT_LABELS } from '../../course/utils/courseModules'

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
  detail: string
  icon: string
}

export interface HomeSummary {
  cards: HomeCourseCard[]
  current: HomeCourseCard | null
  next: HomeNextStep | null
  completedActivities: number
  minutes: number
  certificates: number
}

const ICONS: Record<LearningItem['interaction_type'], string> = {
  video: 'play',
  guided: 'observe',
  decision: 'route',
  matching: 'connect',
  practice: 'reply',
  classification: 'mosaic',
  toolkit: 'key',
  completion: 'puzzle',
  safety_plan: 'sequence',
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
  let next: HomeNextStep | null = null
  if (currentUnit) {
    const lessonIndex = currentUnit.lessons.findIndex((lesson) => !lesson.completed)
    if (lessonIndex === -1) {
      next = { title: 'Evaluación final', detail: currentUnit.title, icon: 'spark' }
    } else {
      const lesson = currentUnit.lessons[lessonIndex]
      const { moduleNumber } = getActivityPosition(buildCourseModules(currentUnit.lessons), lessonIndex)
      next = {
        title: lesson.title,
        detail: `Módulo ${moduleNumber} · ${INTERACTION_SHORT_LABELS[lesson.interaction_type]} · ${lesson.duration_minutes} min`,
        icon: ICONS[lesson.interaction_type],
      }
    }
  }
  const lessons = units.flatMap((unit) => unit.lessons)
  return {
    cards,
    current: currentIndex === -1 ? cards.at(-1) ?? null : cards[currentIndex],
    next,
    completedActivities: lessons.filter((lesson) => lesson.completed && lesson.interaction_type !== 'video').length,
    minutes: lessons.filter((lesson) => lesson.completed).reduce((sum, lesson) => sum + lesson.duration_minutes, 0),
    certificates: units.filter((unit) => unit.certificate).length,
  }
}
