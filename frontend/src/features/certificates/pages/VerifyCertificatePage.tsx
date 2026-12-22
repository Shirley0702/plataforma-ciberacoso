import { useEffect, useState, type FormEvent } from 'react'
import axios from 'axios'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api, getErrorMessage } from '../../../shared/api/httpClient'
import { usePageTitle } from '../../../shared/hooks/usePageTitle'
import { AuthTopbar } from '../../auth/components/AuthTopbar'
import { LoginShield } from '../../auth/components/LoginShield'
import { useAuth } from '../../auth/context/AuthContext'

interface VerifiedCertificate {
  verification_code: string
  student: string
  course_title: string
  issued_at: string
}

type Status = 'idle' | 'checking' | 'valid' | 'unknown' | 'failed'

/** Página pública que abre el QR del certificado: confirma que es auténtico. */
export function VerifyCertificatePage() {
  usePageTitle('Verificar certificado')
  const { code: requestedCode = '' } = useParams()
  const [code, setCode] = useState(requestedCode)
  const [status, setStatus] = useState<Status>(requestedCode ? 'checking' : 'idle')
  const [certificate, setCertificate] = useState<VerifiedCertificate | null>(null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    setCode(requestedCode)
    if (!requestedCode) {
      setStatus('idle')
      return
    }
    let active = true
    setStatus('checking')
    api.get<VerifiedCertificate>(`/courses/certificates/verify/${encodeURIComponent(requestedCode)}/`)
      .then(({ data }) => {
        if (!active) return
        setCertificate(data)
        setStatus('valid')
      })
      .catch((requestError) => {
        if (!active) return
        setError(getErrorMessage(requestError))
        setStatus(axios.isAxiosError(requestError) && requestError.response?.status === 404 ? 'unknown' : 'failed')
      })
    return () => {
      active = false
    }
  }, [requestedCode, attempt])

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const next = code.trim().toUpperCase()
    if (!next) {
      document.getElementById('certificate-code')?.focus()
      return
    }
    setAttempt((current) => current + 1)
    navigate(`/verificar-certificado/${encodeURIComponent(next)}`, { replace: true })
  }

  return (
    <main className="auth-page login-page register-page">
      <AuthTopbar />

      <LoginShield />

      <section className="login-panel" aria-labelledby="certificate-title">
        <h1 id="certificate-title">Verifica un certificado</h1>
        <p>Escribe el código que aparece en el documento.</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="login-field">
            <label className="form-label" htmlFor="certificate-code">Código del certificado</label>
            <div className="login-control">
              <svg className="login-control-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M7 14a5 5 0 1 0 10 0 5 5 0 0 0-10 0M9 4h6M12 4v5" />
              </svg>
              <input
                className="form-control certificate-code"
                id="certificate-code"
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
                maxLength={50}
                value={code}
                onChange={(event) => setCode(event.target.value)}
              />
            </div>
          </div>
          <button className="btn btn-primary login-submit" disabled={status === 'checking'} type="submit">
            {status === 'checking' ? 'Verificando…' : 'Verificar'}
            {status === 'checking' && <span className="login-spinner" aria-hidden="true" />}
          </button>
        </form>

        <div aria-live="polite">
          {status === 'valid' && certificate && (
            <article className="certificate-check">
              <span className="certificate-check-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              </span>
              <div>
                <h2>Certificado auténtico</h2>
                <dl>
                  <div><dt>Otorgado a</dt><dd>{certificate.student}</dd></div>
                  <div><dt>Curso</dt><dd>{certificate.course_title}</dd></div>
                  <div>
                    <dt>Emitido</dt>
                    <dd>{new Date(certificate.issued_at).toLocaleDateString('es-EC', { day: 'numeric', month: 'long', year: 'numeric' })}</dd>
                  </div>
                </dl>
              </div>
            </article>
          )}
          {status === 'unknown' && (
            <div className="alert alert-danger certificate-alert">
              <strong>No existe un certificado con ese código.</strong> Compara cada letra y número.
            </div>
          )}
          {status === 'failed' && <div className="alert alert-danger certificate-alert">{error}</div>}
        </div>

        <p className="login-switch">
          <Link to={user ? '/inicio' : '/acceso'}>{user ? 'Volver al inicio' : 'Ir a iniciar sesión'}</Link>
        </p>
      </section>
    </main>
  )
}
