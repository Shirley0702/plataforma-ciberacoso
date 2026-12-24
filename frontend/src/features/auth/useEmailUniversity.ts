import { useCallback, useEffect, useState } from 'react'
import { api } from '../../shared/api/httpClient'

/** `null` cuando no se pudo consultar: en ese caso decide el servidor al registrarse. */
type University = { recognized: boolean; name: string } | null

const LOOKUP_DELAY = 350
const DOMAIN_PATTERN = /^[^\s@]+@([^\s@.]+(?:\.[^\s@.]+)+)$/

export function getEmailDomain(email: string): string {
  return DOMAIN_PATTERN.exec(email.trim().toLowerCase())?.[1] ?? ''
}

/** Reconoce la universidad por el dominio del correo mientras se escribe. Solo se envía el dominio. */
export function useEmailUniversity(email: string) {
  const domain = getEmailDomain(email)
  const [result, setResult] = useState<{ domain: string; university: University }>({ domain: '', university: null })
  const known = domain !== '' && result.domain === domain

  const lookup = useCallback(async (): Promise<University> => {
    if (known) return result.university
    let university: University = null
    try {
      const { data } = await api.get<NonNullable<University>>('/auth/university/', { params: { domain }, timeout: 5000 })
      university = data
    } catch {
      // Sin respuesta no se bloquea el registro.
    }
    setResult({ domain, university })
    return university
  }, [domain, known, result.university])

  useEffect(() => {
    if (!domain || known) return
    const timer = window.setTimeout(() => void lookup(), LOOKUP_DELAY)
    return () => window.clearTimeout(timer)
  }, [domain, known, lookup])

  return { university: known ? result.university : null, lookup }
}
