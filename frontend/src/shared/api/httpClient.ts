import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'

const ACCESS_KEY = 'cibersegura_access'
const REFRESH_KEY = 'cibersegura_refresh'

export const tokenStorage = {
  access: () => sessionStorage.getItem(ACCESS_KEY),
  refresh: () => sessionStorage.getItem(REFRESH_KEY),
  save: (access: string, refresh?: string) => {
    sessionStorage.setItem(ACCESS_KEY, access)
    if (refresh) sessionStorage.setItem(REFRESH_KEY, refresh)
  },
  clear: () => {
    sessionStorage.removeItem(ACCESS_KEY)
    sessionStorage.removeItem(REFRESH_KEY)
  },
  clearLegacy: () => {
    localStorage.removeItem(ACCESS_KEY)
    localStorage.removeItem(REFRESH_KEY)
  },
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const access = tokenStorage.access()
  if (access) config.headers.Authorization = `Bearer ${access}`
  return config
})

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

let refreshRequest: Promise<string> | null = null

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryConfig | undefined
    const refresh = tokenStorage.refresh()
    const isAuthRoute = original?.url?.includes('/auth/token')

    if (error.response?.status === 401 && original && !original._retry && refresh && !isAuthRoute) {
      original._retry = true
      refreshRequest ??= axios
        .post(`${api.defaults.baseURL}/auth/token/refresh/`, { refresh })
        .then(({ data }) => {
          tokenStorage.save(data.access, data.refresh)
          return data.access as string
        })
        .finally(() => {
          refreshRequest = null
        })

      try {
        const access = await refreshRequest
        original.headers.Authorization = `Bearer ${access}`
        return api(original)
      } catch (refreshError) {
        // Sin conexión la sesión sigue siendo válida: solo se cierra si el servidor la rechaza.
        if (isConnectionError(refreshError)) return Promise.reject(refreshError)
        tokenStorage.clear()
        window.dispatchEvent(new Event('auth-expired'))
      }
    }

    return Promise.reject(error)
  },
)

/** El servicio no respondió o falló por dentro; no dice nada sobre la sesión ni los datos enviados. */
export function isConnectionError(error: unknown): boolean {
  return axios.isAxiosError(error) && (!error.response || error.response.status >= 500)
}

export function getErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) return 'Ocurrió un error inesperado. Inténtalo de nuevo.'
  // Un fallo interno responde con una página HTML (texto), que no trae un motivo para mostrar.
  const body: unknown = error.response?.data
  const data = body && typeof body === 'object' ? body as Record<string, unknown> : undefined
  if (typeof data?.detail === 'string') return data.detail
  if (data) {
    const first = Object.values(data)[0]
    if (Array.isArray(first) && typeof first[0] === 'string') return first[0]
    if (typeof first === 'string') return first
  }
  if (error.code === 'ECONNABORTED') return 'La solicitud tardó demasiado. Revisa tu conexión.'
  return 'No fue posible conectar con el servicio. Inténtalo nuevamente.'
}

/** Código con el que el servidor distingue un motivo concreto (`{ detail, code }`). */
export function getErrorCode(error: unknown): string | undefined {
  if (!axios.isAxiosError(error)) return undefined
  const code = (error.response?.data as Record<string, unknown> | undefined)?.code
  return typeof code === 'string' ? code : undefined
}

/** Errores por campo que devuelve el servidor (`{ campo: ["mensaje"] }`), para mostrarlos junto a cada uno. */
export function getFieldErrors(error: unknown): Record<string, string> {
  if (!axios.isAxiosError(error) || error.response?.status !== 400) return {}
  return Object.fromEntries(
    Object.entries((error.response.data ?? {}) as Record<string, unknown>)
      .map(([field, value]) => [field, Array.isArray(value) ? value[0] : value])
      .filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
  )
}
