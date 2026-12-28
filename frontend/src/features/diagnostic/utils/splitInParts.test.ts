import { describe, expect, it } from 'vitest'
import { splitInParts } from './splitInParts'

describe('splitInParts', () => {
  it('reparte las preguntas en orden y con tamaños parecidos', () => {
    const parts = splitInParts(Array.from({ length: 18 }, (_, index) => index), 4)
    expect(parts.map((part) => part.length)).toEqual([5, 5, 4, 4])
    expect(parts.flat().every(({ item, index }) => item === index)).toBe(true)
  })

  it('no crea partes vacías', () => {
    expect(splitInParts(['a', 'b'], 4)).toHaveLength(2)
    expect(splitInParts([], 4)).toEqual([])
  })
})
