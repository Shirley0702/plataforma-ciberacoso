import { describe, expect, it } from 'vitest'
import type { InteractionType, LearningItem } from '../types'
import { buildCourseModules, getActivityPosition } from './courseModules'

function lesson(id: number, interactionType: InteractionType): LearningItem {
  return {
    id,
    title: interactionType === 'video' ? `Video ${id}` : `Actividad ${id}`,
    summary: 'Objetivo',
    content: 'Contenido',
    interaction_type: interactionType,
    duration_minutes: interactionType === 'video' ? 8 : 6,
    interaction_prompt: 'Completa el contenido.',
    interaction_config: {},
    interaction_response: {},
    completed: false,
  }
}

describe('organización del curso por módulos', () => {
  it('agrupa cada video con sus cuatro actividades siguientes', () => {
    const lessons = [
      lesson(1, 'video'),
      lesson(2, 'guided'),
      lesson(3, 'decision'),
      lesson(4, 'matching'),
      lesson(5, 'practice'),
      lesson(6, 'video'),
      lesson(7, 'classification'),
      lesson(8, 'toolkit'),
      lesson(9, 'completion'),
      lesson(10, 'safety_plan'),
    ]

    const modules = buildCourseModules(lessons)

    expect(modules).toHaveLength(2)
    expect(modules[0].items).toHaveLength(5)
    expect(modules[1].items).toHaveLength(5)
    expect(modules[0].items.map((item) => item.activityNumber)).toEqual([null, 1, 2, 3, 4])
    expect(getActivityPosition(modules, 8)).toEqual({ moduleNumber: 2, activityNumber: 3 })
  })
})
