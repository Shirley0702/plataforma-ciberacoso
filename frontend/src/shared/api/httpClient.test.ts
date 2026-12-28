import { AxiosError, type AxiosResponse } from 'axios'
import { describe, expect, it } from 'vitest'

import { getErrorMessage } from './httpClient'

const failure = (status: number, data: unknown) => (
  new AxiosError('fallo', undefined, undefined, undefined, { status, data } as AxiosResponse)
)

describe('mensaje de error para el participante', () => {
  it('no muestra trozos de la página HTML de un fallo del servidor', () => {
    expect(getErrorMessage(failure(500, '<!doctype html><h1>Server Error</h1>')))
      .toBe('No fue posible conectar con el servicio. Inténtalo nuevamente.')
  })

  it('conserva los motivos que sí envía el servidor', () => {
    expect(getErrorMessage(failure(400, { detail: 'Falta una respuesta.' }))).toBe('Falta una respuesta.')
    expect(getErrorMessage(failure(400, { email: ['El correo no es válido.'] }))).toBe('El correo no es válido.')
  })
})
