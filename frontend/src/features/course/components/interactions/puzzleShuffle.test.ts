import { describe, expect, it } from 'vitest'

import { shuffleOptions, shufflePieces } from './puzzleShuffle'

const pair = (name: string) => [{ id: `${name}-correcta` }, { id: `${name}-otra` }]

describe('puzzleShuffle', () => {
  it('entre dos opciones la correcta cambia de lado', () => {
    const sides = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
      .map((name) => shuffleOptions(pair(name)).findIndex((option) => option.id === `${name}-correcta`))
    expect(new Set(sides)).toEqual(new Set([0, 1]))
  })

  it('no muestra las piezas ya ordenadas', () => {
    const pieces = ['uno', 'dos', 'tres'].map((id) => ({ id }))
    expect(shufflePieces(pieces).map((piece) => piece.id)).not.toEqual(['uno', 'dos', 'tres'])
  })
})
