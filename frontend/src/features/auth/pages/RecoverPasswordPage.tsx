import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, getErrorMessage, getFieldErrors } from '../../../shared/api/httpClient'
import { usePageTitle } from '../../../shared/hooks/usePageTitle'
import { getPasswordRules } from '../../account/utils/accountSummary'
import { AuthTopbar } from '../components/AuthTopbar'
import { CODE_LENGTH, CodeField } from '../components/CodeField'
import { PasswordInput } from '../components/PasswordInput'
import { PasswordRules } from '../components/PasswordRules'
import { FIELD_ICONS, ShieldBuilder, type ShieldPieceName } from '../components/ShieldBuilder'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
/** El servidor exige un minuto entre un código y el siguiente. */
const RESEND_SECONDS = 60

type Errors = Partial<Record<'email' | 'code' | 'new_password' | 'confirm_password', string>>
const FIELD_ORDER = ['email', 'code', 'new_password', 'confirm_password'] as const

export function RecoverPasswordPage() {
  usePageTitle('Recuperar contraseña')
  const [codeSent, setCodeSent] = useState(false)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [requestError, setRequestError] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [resendIn, setResendIn] = useState(0)
  const formRef = useRef<HTMLFormElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (resendIn <= 0) return
    const timer = window.setTimeout(() => setResendIn((current) => current - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [resendIn])

  const normalizedEmail = email.trim().toLowerCase()
  const emailReady = EMAIL_PATTERN.test(normalizedEmail)
  const { rules, passed } = getPasswordRules(password)
  const passwordReady = passed === rules.length
  const confirmationReady = passwordReady && confirmation === password

  const showErrors = (next: Errors) => {
    setErrors(next)
    const first = FIELD_ORDER.find((field) => next[field])
    if (first) formRef.current?.querySelector<HTMLInputElement>(`#recover-${first}`)?.focus()
    return Boolean(first)
  }

  const clearError = (field: keyof Errors) => setErrors((current) => ({ ...current, [field]: undefined }))

  const sendCode = async () => {
    setSubmitting(true)
    setRequestError('')
    setMessage('')
    try {
      await api.post('/auth/password/forgot/', { email: normalizedEmail })
      setResendIn(RESEND_SECONDS)
      return true
    } catch (error) {
      setRequestError(getErrorMessage(error))
      return false
    } finally {
      setSubmitting(false)
    }
  }

  const resend = async () => {
    if (!await sendCode()) return
    setCode('')
    setMessage('Enviamos otro código. Revisa también tu carpeta de spam.')
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!codeSent) {
      if (showErrors({ email: emailReady ? undefined : 'Ingresa un correo institucional válido.' })) return
      if (await sendCode()) setCodeSent(true)
      return
    }
    if (showErrors({
      code: code.length === CODE_LENGTH ? undefined : 'Ingresa el código de 6 dígitos.',
      new_password: passwordReady ? undefined : 'Cumple todos los requisitos.',
      confirm_password: confirmation === password ? undefined : 'Las contraseñas no coinciden.',
    })) return

    setSubmitting(true)
    setRequestError('')
    setMessage('')
    try {
      await api.post('/auth/password/reset/', {
        email: normalizedEmail,
        code,
        new_password: password,
        confirm_password: confirmation,
      })
      navigate('/acceso', { replace: true, state: { recoveredEmail: normalizedEmail } })
    } catch (error) {
      if (!showErrors(getFieldErrors(error))) setRequestError(getErrorMessage(error))
      setSubmitting(false)
    }
  }

  const placed: ShieldPieceName[] = [
    ...(emailReady ? ['email', 'full_name'] as const : []),
    ...(codeSent ? ['birth_date'] as const : []),
    ...(code.length === CODE_LENGTH ? ['accepted_terms'] as const : []),
    ...(passwordReady ? ['password'] as const : []),
    ...(confirmationReady ? ['confirm_password'] as const : []),
  ]

  const renderField = (
    field: 'email' | 'new_password' | 'confirm_password',
    label: string,
    icon: string,
    ready: boolean,
    input: ReactNode,
    help?: ReactNode,
  ) => (
    <div className={`login-field${errors[field] ? ' has-error' : ''}`}>
      <label className="form-label" htmlFor={`recover-${field}`}>{label}</label>
      <div className="login-control">
        <svg className="login-control-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d={icon} />
        </svg>
        {input}
        {ready && (
          <svg className="login-control-check" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        )}
      </div>
      {errors[field] && <div className="login-error" id={`recover-${field}-error`}>{errors[field]}</div>}
      {help}
    </div>
  )

  const inputProps = (field: keyof Errors, helpId?: string) => ({
    id: `recover-${field}`,
    className: `form-control ${errors[field] ? 'is-invalid' : ''}`,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': [errors[field] && `recover-${field}-error`, helpId].filter(Boolean).join(' ') || undefined,
    required: true,
  })

  return (
    <main className="auth-page login-page register-page">
      <AuthTopbar />

      <ShieldBuilder placed={placed} />

      <section className="login-panel" aria-labelledby="recover-title">
        <h1 id="recover-title">{codeSent ? 'Revisa tu correo' : 'Recupera tu contraseña'}</h1>
        {codeSent
          ? <p>Si <strong>{normalizedEmail}</strong> tiene una cuenta, le enviamos un código. Caduca en 10 minutos.</p>
          : <p>Te enviamos un código para elegir otra.</p>}

        {requestError && <div className="alert alert-danger login-alert" role="alert">{requestError}</div>}
        {message && <div className="alert alert-success login-notice" role="status">{message}</div>}

        <form onSubmit={handleSubmit} ref={formRef} noValidate>
          {codeSent ? (
            <div className="register-step is-step-2" key="code">
              <div className="login-field recover-code">
                <label className="form-label" htmlFor="recover-code">Código</label>
                <CodeField
                  id="recover-code"
                  value={code}
                  onChange={(value) => {
                    setCode(value)
                    clearError('code')
                  }}
                  hasError={Boolean(errors.code)}
                  errorId="recover-code-error"
                  autoFocus
                />
                {errors.code && <div className="login-error" id="recover-code-error">{errors.code}</div>}
              </div>
              {/* Permite que el gestor de contraseñas asocie la clave con el correo. */}
              <input type="email" autoComplete="username" value={normalizedEmail} readOnly hidden />
              {renderField('new_password', 'Contraseña nueva', FIELD_ICONS.password, passwordReady, (
                <PasswordInput
                  {...inputProps('new_password', 'recover-rules')}
                  autoComplete="new-password"
                  maxLength={128}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value)
                    clearError('new_password')
                  }}
                />
              ), <PasswordRules id="recover-rules" password={password} hasError={Boolean(errors.new_password)} />)}
              {renderField('confirm_password', 'Confirmar contraseña', FIELD_ICONS.confirm_password, confirmationReady, (
                <PasswordInput
                  {...inputProps('confirm_password')}
                  autoComplete="new-password"
                  maxLength={128}
                  value={confirmation}
                  onChange={(event) => {
                    setConfirmation(event.target.value)
                    clearError('confirm_password')
                  }}
                />
              ))}
            </div>
          ) : renderField('email', 'Correo institucional', FIELD_ICONS.email, emailReady, (
            <input
              {...inputProps('email')}
              type="email"
              autoComplete="username"
              placeholder="usuario@universidad.edu"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                clearError('email')
              }}
            />
          ))}

          <button className="btn btn-primary login-submit" disabled={submitting} type="submit">
            {codeSent
              ? submitting ? 'Guardando…' : 'Cambiar contraseña'
              : submitting ? 'Enviando…' : 'Enviar código'}
            {submitting
              ? <span className="login-spinner" aria-hidden="true" />
              : <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5" /></svg>}
          </button>
        </form>

        {codeSent ? (
          <div className="code-options">
            <button disabled={submitting || resendIn > 0} type="button" onClick={() => void resend()}>
              {resendIn > 0 ? `Pedir otro código en ${resendIn} s` : 'Enviar otro código'}
            </button>
            <button disabled={submitting} type="button" onClick={() => setCodeSent(false)}>Cambiar correo</button>
          </div>
        ) : (
          <p className="login-switch"><Link to="/acceso">Volver a iniciar sesión</Link></p>
        )}
      </section>
    </main>
  )
}
