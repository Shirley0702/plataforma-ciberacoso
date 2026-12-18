import { describe, expect, it } from 'vitest'
import { findPersonalData } from './privacyCheck'

describe('findPersonalData', () => {
  it('detecta correos, teléfonos y usuarios', () => {
    expect(findPersonalData('escríbeme a ana@uni.edu.ec')).toEqual(['correo'])
    expect(findPersonalData('mi número 099 123 4567 lo pasaron')).toEqual(['teléfono'])
    expect(findPersonalData('la cuenta @burlas_clase publicó')).toEqual(['usuario'])
  })

  it('no confunde un relato normal con datos personales', () => {
    expect(findPersonalData('Pasó 3 veces en 2 semanas durante la clase de las 10.')).toEqual([])
  })
})
