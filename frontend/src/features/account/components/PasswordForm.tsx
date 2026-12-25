import { useEffect, useRef, useState, type FormEvent } from 'react'
import { PasswordInput } from '../../auth/components/PasswordInput'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import { api, getErrorMessage, tokenStorage } from '../../../shared/api/httpClient'
import { getPasswordRules } from '../utils/accountSummary'

const EMPTY_FORM = {
  current_password: '',
  new_password: '',
  confirm_password: '',
}

interface PasswordFormProps {
  onCancel: () => void
  onChanged: (message: string) => void
}

export function PasswordForm({ onCancel, onChanged }: PasswordFormProps) {
  const [passwords, setPasswords] = useState(EMPTY_FORM)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { rules } = getPasswordRules(passwords.new_password)
  const matches = Boolean(passwords.confirm_password) && passwords.confirm_password === passwords.new_password

  // En el celular el formulario se abre más abajo: el foco lleva hasta él.
  useEffect(() => titleRef.current?.focus(), [])

  const update = (field: keyof typeof EMPTY_FORM, value: string) => {
    setPasswords((current) => ({ ...current, [field]: value }))
    setError('')
  }

  const save = async (event: FormEvent) => {
    event.preventDefault()
    if (!matches) {
      setError('Las contraseñas nuevas no coinciden.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const { data } = await api.post<{ detail: string; access?: string; refresh?: string }>(
        '/users/password/',
        passwords,
      )
      if (data.access) tokenStorage.save(data.access, data.refresh)
      onChanged(data.detail)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
      setSaving(false)
    }
  }

  return (
    <section className="account-card account-side" aria-labelledby="account-password-form-title">
      <div className="account-card-head">
        <h2 id="account-password-form-title" ref={titleRef} tabIndex={-1}>Cambiar contraseña</h2>
      </div>
      <form className="account-form" onSubmit={save}>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        <div>
          <label className="form-label" htmlFor="current-password">Contraseña actual</label>
          <PasswordInput id="current-password" className="form-control" autoComplete="current-password" value={passwords.current_password} onChange={(event) => update('current_password', event.target.value)} required />
        </div>
        <div className="account-form-pair">
          <div>
            <label className="form-label" htmlFor="new-password">Nueva contraseña</label>
            <PasswordInput id="new-password" className="form-control" minLength={10} maxLength={128} autoComplete="new-password" aria-describedby="password-rules" value={passwords.new_password} onChange={(event) => update('new_password', event.target.value)} required />
          </div>
          <div>
            <label className="form-label" htmlFor="confirm-new-password">Repite la nueva</label>
            <PasswordInput id="confirm-new-password" className="form-control" autoComplete="new-password" aria-describedby="password-match" value={passwords.confirm_password} onChange={(event) => update('confirm_password', event.target.value)} required />
            <p id="password-match" className={`account-match ${matches ? 'is-ok' : ''}`} aria-live="polite">
              {passwords.confirm_password ? (matches ? '✓ Coinciden' : 'Aún no coinciden') : ''}
            </p>
          </div>
        </div>
        <ul className="account-rules" id="password-rules" aria-label="Tu nueva contraseña necesita">
          {rules.map((rule) => (
            <li key={rule.label} className={rule.ok ? 'is-ok' : ''}>
              <span className="account-rule-check" aria-hidden="true">{rule.ok && <PuzzleIcon name="check" size={12} />}</span>
              {rule.label}
              <span className="visually-hidden">{rule.ok ? ': cumplido' : ': pendiente'}</span>
            </li>
          ))}
        </ul>
        <div className="account-actions">
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Guardando…' : 'Guardar'}</button>
          <button className="btn btn-outline-primary" type="button" disabled={saving} onClick={onCancel}>Cancelar</button>
        </div>
      </form>
    </section>
  )
}
