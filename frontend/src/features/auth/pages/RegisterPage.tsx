import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { getErrorMessage, getFieldErrors } from '../../../shared/api/httpClient'
import { usePageTitle } from '../../../shared/hooks/usePageTitle'
import { AuthTopbar } from '../components/AuthTopbar'
import { PasswordInput } from '../components/PasswordInput'
import { PasswordRules } from '../components/PasswordRules'
import { RegistrationSteps } from '../components/RegistrationSteps'
import { FIELD_ICONS, ShieldBuilder } from '../components/ShieldBuilder'
import { useAuth } from '../context/AuthContext'
import {
  sanitizeFullName,
  EARLIEST_BIRTH_DATE,
  TODAY_DATE,
  validateRegistration,
  type RegistrationErrors,
  type RegistrationForm,
} from '../registrationValidation'
import { useEmailUniversity } from '../useEmailUniversity'
import { verificationStorage } from '../verificationStorage'

type Field = keyof RegistrationForm

const UNKNOWN_UNIVERSITY = 'Ese dominio no es de una universidad reconocida. Usa tu correo institucional.'

const initialForm: RegistrationForm = {
  full_name: '',
  birth_date: '',
  email: '',
  password: '',
  confirm_password: '',
  accepted_terms: false,
}
const STEP_FIELDS: Record<1 | 2, Field[]> = {
  1: ['full_name', 'birth_date', 'email'],
  2: ['password', 'confirm_password', 'accepted_terms'],
}
const FIELD_IDS: Record<Field, string> = {
  full_name: 'full-name',
  birth_date: 'birth-date',
  email: 'email',
  password: 'register-password',
  confirm_password: 'confirm-password',
  accepted_terms: 'terms',
}

export function RegisterPage() {
  usePageTitle('Crear cuenta')
  const [form, setForm] = useState(initialForm)
  const [step, setStep] = useState<1 | 2>(1)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [active, setActive] = useState<Field | null>(null)
  const [serverErrors, setServerErrors] = useState<RegistrationErrors>({})
  const [requestError, setRequestError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [checkingEmail, setCheckingEmail] = useState(false)
  const pendingFocus = useRef<Field | null>(null)
  const { user, register } = useAuth()
  const navigate = useNavigate()
  const { university, lookup } = useEmailUniversity(form.email)
  const errors = useMemo<RegistrationErrors>(
    () => ({
      ...serverErrors,
      ...(university?.recognized === false && { email: UNKNOWN_UNIVERSITY }),
      ...validateRegistration(form),
    }),
    [form, serverErrors, university],
  )

  // El campo que debe recibir el foco puede pertenecer a un paso que aún no está en pantalla.
  useEffect(() => {
    if (!pendingFocus.current) return
    document.getElementById(FIELD_IDS[pendingFocus.current])?.focus()
    pendingFocus.current = null
  })

  if (user) return <Navigate to="/inicio" replace />

  const isReady = (field: Field) => Boolean(form[field]) && !errors[field]
  const showError = (field: Field) => (touched[field] ? errors[field] : undefined)
  const touch = (fields: Field[]) => setTouched((current) => ({
    ...current,
    ...Object.fromEntries(fields.map((field) => [field, true])),
  }))

  const update = (field: Field, value: string | boolean) => {
    setForm((current) => ({ ...current, [field]: value }))
    setServerErrors((current) => ({ ...current, [field]: undefined }))
    setRequestError('')
  }

  const goTo = (nextStep: 1 | 2, focus: Field) => {
    pendingFocus.current = focus
    setStep(nextStep)
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setRequestError('')
    touch(STEP_FIELDS[step])
    const invalid = STEP_FIELDS[step].find((field) => errors[field])
    if (invalid) {
      document.getElementById(FIELD_IDS[invalid])?.focus()
      return
    }
    if (step === 1) {
      setCheckingEmail(true)
      const found = await lookup()
      setCheckingEmail(false)
      if (found?.recognized === false) document.getElementById(FIELD_IDS.email)?.focus()
      else goTo(2, 'password')
      return
    }

    setSubmitting(true)
    try {
      const email = await register({
        ...form,
        full_name: form.full_name.trim().replace(/\s+/g, ' '),
        email: form.email.trim().toLowerCase(),
      })
      verificationStorage.save(email)
      navigate('/verificar-correo', { replace: true })
    } catch (error) {
      const fieldErrors = getFieldErrors(error) as RegistrationErrors
      const rejected = [...STEP_FIELDS[1], ...STEP_FIELDS[2]].find((field) => fieldErrors[field])
      if (rejected) {
        setServerErrors(fieldErrors)
        touch(Object.keys(fieldErrors) as Field[])
        goTo(STEP_FIELDS[1].includes(rejected) ? 1 : 2, rejected)
      } else {
        setRequestError(getErrorMessage(error))
      }
    } finally {
      setSubmitting(false)
    }
  }

  const inputProps = (field: Field, helpId?: string) => ({
    id: FIELD_IDS[field],
    className: `form-control ${showError(field) ? 'is-invalid' : ''}`,
    onFocus: () => setActive(field),
    onBlur: () => {
      setActive(null)
      if (form[field]) touch([field])
    },
    'aria-invalid': Boolean(showError(field)),
    'aria-describedby': [showError(field) && `${field}-error`, helpId].filter(Boolean).join(' ') || undefined,
    required: true,
  })

  const renderField = (field: Exclude<Field, 'accepted_terms'>, label: string, input: ReactNode, help?: ReactNode) => (
    <div className={`login-field${showError(field) ? ' has-error' : ''}`}>
      <label className="form-label" htmlFor={FIELD_IDS[field]}>{label}</label>
      <div className={`login-control is-${field.replace('_', '-')}`}>
        <svg className="login-control-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d={FIELD_ICONS[field]} />
        </svg>
        {input}
        {isReady(field) && (
          <svg className="login-control-check" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        )}
      </div>
      {showError(field) && <div className="login-error" id={`${field}-error`}>{showError(field)}</div>}
      {help}
    </div>
  )

  return (
    <main className="auth-page login-page register-page">
      <AuthTopbar />

      <ShieldBuilder placed={[...STEP_FIELDS[1], ...STEP_FIELDS[2]].filter(isReady)} active={active} />

      <section className="login-panel" aria-labelledby="register-title">
        <h1 id="register-title">Crea tu cuenta</h1>
        <p>Cada dato correcto suma una pieza a tu escudo.</p>
        <RegistrationSteps current={step} />

        {requestError && <div className="alert alert-danger login-alert" role="alert">{requestError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className={`register-step is-step-${step}`} key={step}>
            {step === 1 ? (
              <>
                {renderField('full_name', 'Nombre completo', (
                  <input
                    {...inputProps('full_name')}
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    placeholder="Nombre y apellido"
                    value={form.full_name}
                    onChange={(event) => update('full_name', sanitizeFullName(event.target.value))}
                  />
                ))}
                {renderField('birth_date', 'Fecha de nacimiento', (
                  <input
                    {...inputProps('birth_date')}
                    type="date"
                    autoComplete="bday"
                    min={EARLIEST_BIRTH_DATE}
                    max={TODAY_DATE}
                    value={form.birth_date}
                    onChange={(event) => update('birth_date', event.target.value)}
                  />
                ))}
                {renderField('email', 'Correo institucional', (
                  <input
                    {...inputProps('email', showError('email') ? undefined : 'email-help')}
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="usuario@universidad.edu"
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                  />
                ), (
                  <div className={showError('email') ? 'visually-hidden' : 'form-text'} id="email-help" role="status">
                    {showError('email') ? '' : university?.recognized ? (
                      <span className="register-university">
                        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                          <path d="M3 9.500 12 4l9 5.500zM5.500 10v7M10 10v7M14 10v7M18.500 10v7M3.500 20h17" />
                        </svg>
                        <span>{university.name || 'Correo universitario reconocido'}</span>
                      </span>
                    ) : 'Tu universidad aparecerá aquí según tu correo.'}
                  </div>
                ))}
              </>
            ) : (
              <>
                {/* Permite que el gestor de contraseñas asocie la clave con el correo del paso anterior. */}
                <input type="email" autoComplete="username" value={form.email} readOnly hidden />
                {renderField('password', 'Contraseña', (
                  <PasswordInput
                    {...inputProps('password', 'password-help')}
                    autoComplete="new-password"
                    maxLength={128}
                    value={form.password}
                    onChange={(event) => update('password', event.target.value)}
                  />
                ), (
                  <PasswordRules id="password-help" password={form.password} hasError={Boolean(showError('password'))} />
                ))}
                {renderField('confirm_password', 'Confirmar contraseña', (
                  <PasswordInput
                    {...inputProps('confirm_password')}
                    autoComplete="new-password"
                    maxLength={128}
                    value={form.confirm_password}
                    onChange={(event) => update('confirm_password', event.target.value)}
                  />
                ))}
                <div className={`register-consent${showError('accepted_terms') ? ' has-error' : ''}`}>
                  <input
                    {...inputProps('accepted_terms')}
                    className="form-check-input"
                    type="checkbox"
                    checked={form.accepted_terms}
                    onChange={(event) => update('accepted_terms', event.target.checked)}
                  />
                  <label htmlFor="terms">Entiendo que esta plataforma orienta, pero no reemplaza ayuda profesional ni una denuncia.</label>
                </div>
                {showError('accepted_terms') && <div className="login-error" id="accepted_terms-error">{showError('accepted_terms')}</div>}
              </>
            )}
          </div>

          <div className="register-actions">
            {step === 2 && (
              <button className="btn btn-outline-primary" disabled={submitting} type="button" onClick={() => goTo(1, 'full_name')}>Atrás</button>
            )}
            <button className="btn btn-primary login-submit" disabled={submitting || checkingEmail} type="submit">
              {step === 1 ? (checkingEmail ? 'Comprobando…' : 'Continuar') : submitting ? 'Enviando código…' : 'Enviar código'}
              {submitting || checkingEmail
                ? <span className="login-spinner" aria-hidden="true" />
                : <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5" /></svg>}
            </button>
          </div>
        </form>
        <p className="login-switch">¿Ya tienes cuenta? <Link to="/acceso">Iniciar sesión</Link></p>
      </section>
    </main>
  )
}
