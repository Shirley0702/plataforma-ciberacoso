import type { CourseUnit, LearningItem } from '../../course/types'
import { getActivityCover } from '../../course/config/coursePuzzleVisuals'
import { buildCourseModules, getModuleForLesson } from '../../course/utils/courseModules'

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
  image?: string
}

export interface HomeModuleItem {
  id: number
  title: string
  image?: string
  state: 'done' | 'current' | 'pending'
}

export interface HomeModule {
  number: number
  items: HomeModuleItem[]
}

export interface HomeSummary {
  cards: HomeCourseCard[]
  current: HomeCourseCard | null
  next: HomeNextStep | null
  module: HomeModule | null
}

function posterOf(unit: CourseUnit) {
  return unit.lessons.find((lesson) => lesson.interaction_config?.poster_url)?.interaction_config.poster_url
}

function imageOf(unit: CourseUnit, lesson: LearningItem) {
  return lesson.interaction_type === 'video'
    ? lesson.interaction_config.poster_url
    : getActivityCover(unit.slug, lesson.interaction_type)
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
  let module: HomeModule | null = null
  if (currentUnit) {
    const lessonIndex = currentUnit.lessons.findIndex((lesson) => !lesson.completed)
    if (lessonIndex === -1) {
      next = { title: 'Evaluación final', detail: 'Último paso del curso', image: posterOf(currentUnit) }
    } else {
      const lesson = currentUnit.lessons[lessonIndex]
      const courseModule = getModuleForLesson(buildCourseModules(currentUnit.lessons), lessonIndex)
      next = {
        title: lesson.title,
        detail: `Módulo ${courseModule?.number ?? 1} · ${lesson.duration_minutes} min`,
        image: imageOf(currentUnit, lesson),
      }
      module = courseModule ? {
        number: courseModule.number,
        items: courseModule.items.map((item) => ({
          id: item.lesson.id,
          title: item.lesson.title,
          image: imageOf(currentUnit, item.lesson),
          state: item.lessonIndex === lessonIndex ? 'current' : item.lesson.completed ? 'done' : 'pending',
        })),
      } : null
    }
  }
  return {
    cards,
    current: currentIndex === -1 ? cards.at(-1) ?? null : cards[currentIndex],
    next,
    module,
  }
}
