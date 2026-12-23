import { describe, expect, it } from 'vitest'
import type { CourseUnit, LearningItem } from '../../course/types'
import { summarizeHome } from './homeSummary'

const lesson = (id: number, type: LearningItem['interaction_type'], completed: boolean): LearningItem => ({
  id,
  title: `Lección ${id}`,
  summary: '',
  content: '',
  interaction_type: type,
  duration_minutes: 5,
  interaction_prompt: '',
  interaction_config: type === 'video' ? { video_url: '/v.mp4', poster_url: `/p${id}.jpg` } : {},
  interaction_response: {},
  completed,
})

const unit = (id: number, lessons: LearningItem[], certificate = false): CourseUnit => ({
  id,
  title: `Curso ${id}`,
  slug: `curso-${id}`,
  description: '',
  order: id,
  priority: id,
  duration_minutes: 30,
  lessons,
  quiz_unlocked: false,
  quiz_questions: [],
  latest_quiz: null,
  certificate: certificate ? { verification_code: 'X', download_url: '/c' } : null,
})

describe('resumen de inicio', () => {
  it('calcula la siguiente actividad, su imagen y los cursos bloqueados', () => {
    const summary = summarizeHome([
      unit(1, [lesson(1, 'video', true), lesson(2, 'guided', true), lesson(3, 'matching', false), lesson(4, 'practice', false)]),
      unit(2, [lesson(5, 'video', false)]),
    ])

    expect(summary.next).toEqual({
      title: 'Lección 3',
      detail: 'Módulo 1 · 5 min',
      image: '/assets/course-videos/narrative/pieces/prevencion/matching-4.webp',
    })
    expect(summary.module?.number).toBe(1)
    expect(summary.module?.items.map((item) => item.state)).toEqual(['done', 'done', 'current', 'pending'])
    expect(summary.current).toMatchObject({ number: 1, percentage: 50, poster: '/p1.jpg' })
    expect(summary.cards[1]).toMatchObject({ unlocked: false, percentage: 0 })
  })

  it('propone la evaluación final cuando todas las lecciones están hechas', () => {
    const summary = summarizeHome([unit(1, [lesson(1, 'video', true)])])
    expect(summary.next?.title).toBe('Evaluación final')
    expect(summary.module).toBeNull()
  })

  it('usa la portada del video cuando el siguiente paso es un video', () => {
    const summary = summarizeHome([unit(1, [lesson(1, 'video', false)])])
    expect(summary.next?.image).toBe('/p1.jpg')
  })
})
