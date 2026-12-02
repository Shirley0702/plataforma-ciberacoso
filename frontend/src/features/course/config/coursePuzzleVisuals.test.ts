import { describe, expect, it } from 'vitest'
import { getCoursePuzzleVisual } from './coursePuzzleVisuals'

describe('recursos visuales de los puzzles', () => {
  it('asigna una imagen diferente a cada mecánica del curso', () => {
    const sources = [
      getCoursePuzzleVisual('acoso-vertical', 'guided').src,
      getCoursePuzzleVisual('acoso-vertical', 'decision').src,
      getCoursePuzzleVisual('acoso-vertical', 'matching').src,
      getCoursePuzzleVisual('acoso-vertical', 'practice').src,
      getCoursePuzzleVisual('acoso-vertical', 'safety_plan').src,
    ]

    expect(new Set(sources)).toHaveLength(5)
    expect(sources).toEqual(expect.arrayContaining([
      '/assets/course-puzzles/authority-v3.jpg',
      '/assets/course-puzzles/authority/sequence-v2.jpg',
    ]))
    expect(sources.every((source) => /-v\d+\.jpg$/.test(source))).toBe(true)
  })

  it('muestra la pista del video que corresponde a cada bloque de actividades', () => {
    const conceptCue = getCoursePuzzleVisual('acoso-tecnologico', 'decision').videoCue
    const responseCue = getCoursePuzzleVisual('acoso-tecnologico', 'matching').videoCue

    expect(conceptCue).toContain('permiso claro')
    expect(responseCue).toContain('protege el correo')
    expect(conceptCue).not.toBe(responseCue)
  })
})
