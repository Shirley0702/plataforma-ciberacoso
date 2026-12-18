import type { LearningItem } from '../types'

export interface CourseModuleItem {
  lesson: LearningItem
  lessonIndex: number
  activityNumber: number | null
}

export interface CourseModule {
  number: number
  title: string
  summary: string
  durationMinutes: number
  items: CourseModuleItem[]
}

export function buildCourseModules(lessons: LearningItem[]): CourseModule[] {
  const modules: CourseModule[] = []
  let currentModule: CourseModule | null = null

  lessons.forEach((lesson, lessonIndex) => {
    if (lesson.interaction_type === 'video' || !currentModule) {
      currentModule = {
        number: modules.length + 1,
        title: lesson.title,
        summary: lesson.summary,
        durationMinutes: 0,
        items: [],
      }
      modules.push(currentModule)
    }

    const activityNumber = lesson.interaction_type === 'video'
      ? null
      : currentModule.items.filter((item) => item.activityNumber !== null).length + 1

    currentModule.items.push({ lesson, lessonIndex, activityNumber })
    currentModule.durationMinutes += lesson.duration_minutes
  })

  return modules
}

export function getModuleForLesson(
  modules: CourseModule[],
  lessonIndex: number,
): CourseModule | undefined {
  return modules.find((module) => (
    module.items.some((item) => item.lessonIndex === lessonIndex)
  ))
}

export function getActivityPosition(
  modules: CourseModule[],
  lessonIndex: number,
): { moduleNumber: number; activityNumber: number | null } {
  for (const module of modules) {
    const item = module.items.find((candidate) => candidate.lessonIndex === lessonIndex)
    if (item) {
      return {
        moduleNumber: module.number,
        activityNumber: item.activityNumber,
      }
    }
  }

  return { moduleNumber: 1, activityNumber: null }
}

export const INTERACTION_SHORT_LABELS: Record<LearningItem['interaction_type'], string> = {
  video: 'Video',
  guided: 'Laboratorio',
  decision: 'Decisiones',
  matching: 'Conexiones',
  practice: 'Respuestas',
  classification: 'Clasificación',
  toolkit: 'Herramientas',
  completion: 'Completar',
  safety_plan: 'Secuencia',
}
