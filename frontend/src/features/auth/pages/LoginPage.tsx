import { useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { adminPanelUrl } from '../../../shared/config/runtime'
import { getErrorCode, getErrorMessage } from '../../../shared/api/httpClient'
import { usePageTitle } from '../../../shared/hooks/usePageTitle'
import { useAuth } from '../context/AuthContext'
import { validateLogin, type LoginForm } from '../loginValidation'
import { AuthTopbar } from '../components/AuthTopbar'
import { LoginShield } from '../components/LoginShield'
import { PasswordInput } from '../components/PasswordInput'
import { verificationStorage } from '../verificationStorage'

export function LoginPage() {
  usePageTitle('Iniciar sesión')
  const recoveredEmail = (useLocation().state as { recoveredEmail?: string } | null)?.recoveredEmail
  const [identifier, setIdentifier] = useState(recoveredEmail ?? '')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [touched, setTouched] = useState({ identifier: false, password: false })
  const [capsLock, setCapsLock] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { login, sessionExpired } = useAuth()
  const navigate = useNavigate()
  const identifierRef = useRef<HTMLInputElement>(null)
  const fieldErrors = useMemo(
    () => validateLogin({ identifier, password }),
    [identifier, password],
  )

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setTouched({ identifier: true, password: true })
    setError('')
    if (Object.keys(fieldErrors).length) {
      if (fieldErrors.identifier) identifierRef.current?.focus()
      else document.getElementById('password')?.focus()
      return
    }
    setSubmitting(true)
    try {
      await login(identifier.trim().toLowerCase(), password)
    } catch (requestError) {
      if (getErrorCode(requestError) === 'email_not_verified') {
        verificationStorage.save(identifier.trim().toLowerCase())
        navigate('/verificar-correo', { state: { pendingAccount: true } })
        return
      }
      setError(getErrorMessage(requestError))
      // El botón se desactivó al enviar: se vuelve al campo que casi siempre hay que corregir.
      document.getElementById('password')?.focus()
    } finally {
      setSubmitting(false)
    }
  }

  const updateField = (field: keyof LoginForm, value: string) => {
    if (field === 'identifier') setIdentifier(value)
    else setPassword(value)
    setError('')
  }

  const showError = (field: keyof LoginForm) => (touched[field] ? fieldErrors[field] : undefined)
  const identifierError = showError('identifier')
  const passwordError = showError('password')
  const identifierReady = Boolean(identifier.trim()) && !fieldErrors.identifier

  return (
    <main className="auth-page login-page">
      <AuthTopbar />

      <LoginShield />

      <section className="login-panel" aria-labelledby="login-title">
        <h1>
          <span className="visually-hidden">En línea, aprende a reconocer señales, protegerte y pedir apoyo.</span>
          <span aria-hidden="true">
            En línea, aprende a
            <span className="login-words">
              {['reconocer señales.', 'protegerte.', 'pedir apoyo.', 'reconocer señales.'].map((word, index) => (
                <span key={index}>{word}</span>
              ))}
            </span>
          </span>
        </h1>
        <h2 id="login-title">Inicia sesión</h2>
        <p>Sigue donde lo dejaste.</p>

        {recoveredEmail && !error && (
          <div className="alert alert-success login-notice" role="status">Contraseña actualizada. Ya puedes entrar.</div>
        )}
        {sessionExpired && !recoveredEmail && !error && (
          <div className="alert alert-success login-notice" role="status">Tu sesión venció por seguridad. Vuelve a entrar.</div>
        )}
        {error && <div className="alert alert-danger login-alert" role="alert">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className={`login-field${identifierError ? ' has-error' : ''}`}>
            <label className="form-label" htmlFor="identifier">Correo institucional</label>
            <div className="login-control">
              <svg className="login-control-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7.5 8 6 8-6" />
              </svg>
              <input
                className={`form-control ${identifierError ? 'is-invalid' : ''}`}
                id="identifier"
                ref={identifierRef}
                type="text"
                inputMode="email"
                autoCapitalize="none"
                spellCheck={false}
                autoComplete="username"
                placeholder="usuario@universidad.edu"
                value={identifier}
                onChange={(event) => updateField('identifier', event.target.value)}
                onBlur={() => identifier && setTouched((current) => ({ ...current, identifier: true }))}
                aria-describedby={identifierError ? 'identifier-error' : undefined}
                aria-invalid={Boolean(identifierError)}
                required
              />
              {identifierReady && (
                <svg className="login-control-check" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>
              )}
            </div>
            {identifierError && <div className="login-error" id="identifier-error">{identifierError}</div>}
          </div>

          <div className={`login-field${passwordError ? ' has-error' : ''}`}>
            <label className="form-label" htmlFor="password">Contraseña</label>
            <div
              className="login-control"
              onBlur={() => setCapsLock(false)}
              onKeyUp={(event) => setCapsLock(event.getModifierState('CapsLock'))}
            >
              <svg className="login-control-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <PasswordInput
                className={`form-control ${passwordError ? 'is-invalid' : ''}`}
                id="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => updateField('password', event.target.value)}
                aria-describedby={[passwordError && 'login-password-error', capsLock && 'login-caps'].filter(Boolean).join(' ') || undefined}
                aria-invalid={Boolean(passwordError)}
                required
              />
            </div>
            {passwordError && <div className="login-error" id="login-password-error">{passwordError}</div>}
            {capsLock && <div className="login-caps" id="login-caps" role="status">Bloq Mayús está activado</div>}
            <Link className="login-forgot" to="/recuperar-contrasena">¿Olvidaste tu contraseña?</Link>
          </div>

          <button className="btn btn-primary login-submit" disabled={submitting} type="submit">
            {submitting ? 'Ingresando…' : 'Iniciar sesión'}
            {submitting
              ? <span className="login-spinner" aria-hidden="true" />
              : <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h13M13 6.500l5.5 5.5-5.5 5.5" /></svg>}
          </button>
        </form>

        <p className="login-switch">
          ¿Aún no tienes cuenta? <Link to="/registro">Crear una cuenta</Link>
        </p>

        <footer className="login-footer">
          <Link to="/verificar-certificado">Verificar certificado</Link>
          <a href={adminPanelUrl}>Administración</a>
        </footer>
      </section>
    </main>
  )
}
