import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { getErrorMessage } from '../../../shared/api/httpClient'
import { usePageTitle } from '../../../shared/hooks/usePageTitle'
import { AuthTopbar } from '../components/AuthTopbar'
import { CODE_LENGTH, CodeField } from '../components/CodeField'
import { RegistrationSteps } from '../components/RegistrationSteps'
import { ALL_SHIELD_PIECES, ShieldBuilder } from '../components/ShieldBuilder'
import { useAuth } from '../context/AuthContext'
import { verificationStorage } from '../verificationStorage'

/** El servidor exige un minuto entre un código y el siguiente. */
const RESEND_SECONDS = 60
const CELEBRATION_MS = 1400

export function VerifyEmailPage() {
  usePageTitle('Verificar correo')
  const email = verificationStorage.get()
  // Llega desde el acceso: dejó el registro a medias y su código pudo caducar.
  const pendingAccount = Boolean((useLocation().state as { pendingAccount?: boolean } | null)?.pendingAccount)
  const [code, setCode] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [verified, setVerified] = useState(false)
  const [resendIn, setResendIn] = useState(pendingAccount ? 0 : RESEND_SECONDS)
  const inputRef = useRef<HTMLInputElement>(null)
  const { user, verifyEmail, resendVerification } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (resendIn <= 0) return
    const timer = window.setTimeout(() => setResendIn((current) => current - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [resendIn])

  useEffect(() => {
    if (!verified) return
    const timer = window.setTimeout(() => {
      verificationStorage.clear()
      navigate('/inicio', { replace: true })
    }, CELEBRATION_MS)
    return () => window.clearTimeout(timer)
  }, [verified, navigate])

  // Mientras se verifica, la sesión ya puede existir: se espera a que termine la animación del escudo.
  if (user && !submitting && !verified) return <Navigate to="/inicio" replace />
  if (!email) return <Navigate to="/registro" replace />

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setMessage('')
    if (code.length !== CODE_LENGTH) {
      setError('Ingresa el código de 6 dígitos enviado a tu correo.')
      inputRef.current?.focus()
      return
    }
    setSubmitting(true)
    setError('')
    try {
      await verifyEmail(email, code)
      setVerified(true)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
      inputRef.current?.focus()
    } finally {
      setSubmitting(false)
    }
  }

  const resend = async () => {
    setSubmitting(true)
    setError('')
    setMessage('')
    try {
      await resendVerification(email)
      setCode('')
      setResendIn(RESEND_SECONDS)
      setMessage('Enviamos un código nuevo. Revisa también tu carpeta de spam.')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="auth-page login-page register-page">
      <AuthTopbar />

      <ShieldBuilder placed={ALL_SHIELD_PIECES} codeDigits={code.length} verified={verified} />

      <section className="login-panel" aria-labelledby="verification-title">
        <h1 id="verification-title">Revisa tu correo</h1>
        {pendingAccount
          ? <p>Falta activar tu cuenta. Pide un código nuevo para <strong>{email}</strong>.</p>
          : <p>Enviamos un código a <strong>{email}</strong>. Caduca en 10 minutos.</p>}
        <RegistrationSteps current={3} />

        {error && <div className="alert alert-danger login-alert" role="alert" id="code-error">{error}</div>}
        {message && <div className="alert alert-success login-notice" role="status">{message}</div>}
        {verified && <div className="alert alert-success login-notice" role="status">¡Tu cuenta está activa!</div>}

        <form onSubmit={handleSubmit} noValidate>
          <label className="form-label" htmlFor="verification-code">Código de verificación</label>
          <CodeField
            id="verification-code"
            inputRef={inputRef}
            value={code}
            onChange={(value) => {
              setCode(value)
              setError('')
            }}
            hasError={Boolean(error)}
            errorId="code-error"
            autoFocus
          />
          <button className="btn btn-primary login-submit" disabled={submitting || verified} type="submit">
            {submitting ? 'Verificando…' : 'Activar cuenta'}
            {submitting
              ? <span className="login-spinner" aria-hidden="true" />
              : <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>}
          </button>
        </form>

        <div className="code-options">
          <button disabled={submitting || verified || resendIn > 0} type="button" onClick={() => void resend()}>
            {resendIn > 0 ? `Pedir otro código en ${resendIn} s` : 'Enviar un código nuevo'}
          </button>
          <Link to="/registro" onClick={() => verificationStorage.clear()}>Cambiar correo</Link>
        </div>
      </section>
    </main>
  )
}
