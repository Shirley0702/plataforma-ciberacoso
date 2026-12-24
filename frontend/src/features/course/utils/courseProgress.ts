import type { CourseUnit } from '../types'

/** La evaluación final es un paso más: el curso solo llega al 100 % cuando se aprueba. */
export function courseProgress(unit: Pick<CourseUnit, 'lessons' | 'certificate'> | undefined) {
  const lessons = unit?.lessons ?? []
  const total = lessons.length + 1
  const completed = unit?.certificate ? total : lessons.filter((lesson) => lesson.completed).length
  return { completed, total, percentage: Math.round(completed / total * 100) }
}
