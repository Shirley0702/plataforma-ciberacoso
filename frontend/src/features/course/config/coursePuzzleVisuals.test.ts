import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { getActivityCover, getCoursePuzzleVisual } from './coursePuzzleVisuals'

const slugs = [
  'acoso-vertical',
  'acoso-horizontal',
  'acoso-tecnologico',
  'acoso-vulnerabilidad',
  'fundamentos-preventivos',
]
const kinds = [
  'guided',
  'decision',
  'matching',
  'practice',
  'classification',
  'toolkit',
  'completion',
  'safety_plan',
] as const
const visuals = slugs.flatMap((slug) => kinds.map((kind) => getCoursePuzzleVisual(slug, kind)))

describe('recursos visuales de los puzzles', () => {
  it('da a cada pieza de los cinco cursos una imagen propia', () => {
    const sources = visuals.flatMap((visual) => visual.pieces)

    expect(sources).toHaveLength(145)
    expect(new Set(sources)).toHaveLength(145)
  })

  it('solo usa imágenes que existen', () => {
    const missing = visuals
      .flatMap((visual) => [...visual.pieces, visual.closing])
      .filter((source) => !existsSync(resolve('public', `.${source}`)))

    expect(missing).toEqual([])
  })

  it('tiene una portada de Inicio para cada actividad de cada curso', () => {
    const missing = slugs
      .flatMap((slug) => kinds.map((kind) => getActivityCover(slug, kind)))
      .filter((source) => !existsSync(resolve('public', `.${source}`)))

    expect(missing).toEqual([])
  })

  it('no cierra la mochila ni la cinta con la imagen de una trampa', () => {
    const toolkit = getCoursePuzzleVisual('acoso-vertical', 'toolkit')
    const classification = getCoursePuzzleVisual('acoso-vertical', 'classification')

    expect(toolkit.closing).toBe(toolkit.pieces[3])
    expect(classification.closing).toBe(classification.pieces[0])
  })
})
