import axios from 'axios'

/** Distingue un requisito pendiente (403) de un fallo que se puede reintentar. */
export function isForbidden(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 403
}
