import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useAuth } from '../../auth/context/AuthContext'
import { calculateAge, EARLIEST_BIRTH_DATE, sanitizeFullName, TODAY_DATE } from '../../auth/registrationValidation'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import { api, getErrorMessage } from '../../../shared/api/httpClient'
import { formatBirthDate, type ProfileForm } from '../utils/accountSummary'

/** Datos de la cuenta: se leen de un vistazo y se corrigen en el mismo lugar. */
export function ProfileCard() {
  const { user, refreshUser } = useAuth()
  const [form, setForm] = useState<ProfileForm | null>(null)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const editRef = useRef<HTMLButtonElement>(null)
  const wasEditing = useRef(false)
  const editing = form !== null
  const age = form && calculateAge(form.birth_date)

  // Al abrir o cerrar el formulario desaparece el control usado: el foco sigue en la tarjeta.
  useEffect(() => {
    if (editing) nameRef.current?.focus()
    else if (wasEditing.current) editRef.current?.focus()
    wasEditing.current = editing
  }, [editing])

  const startEditing = () => {
    setSaved(false)
    setError('')
    setForm({
      full_name: user?.full_name ?? '',
      birth_date: user?.birth_date ?? '',
      university: user?.university ?? '',
    })
  }

  const update = (field: keyof ProfileForm, value: string) => {
    setForm((current) => current && { ...current, [field]: value })
    setError('')
  }

  const save = async (event: FormEvent) => {
    event.preventDefault()
    if (!form) return
    if (form.full_name.trim().split(/\s+/).length < 2) {
      setError('Ingresa al menos un nombre y un apellido.')
      return
    }
    setSaving(true)
    setError('')
    try {
      await api.patch('/users/profile/', {
        full_name: form.full_name.trim(),
        birth_date: form.birth_date,
        university: form.university.trim(),
      })
      await refreshUser()
      setForm(null)
      setSaved(true)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="account-card" aria-labelledby="account-data-title">
      <div className="account-card-head">
        <h2 id="account-data-title">Mis datos</h2>
        {!editing && (
          <button className="btn btn-outline-primary" type="button" ref={editRef} aria-label="Editar mis datos" onClick={startEditing}>Editar</button>
        )}
      </div>

      {form ? (
        <form className="account-form" onSubmit={save}>
          {error && <div className="alert alert-danger" role="alert">{error}</div>}
          <div>
            <label className="form-label" htmlFor="account-full-name">Nombre completo</label>
            <input id="account-full-name" ref={nameRef} className="form-control" maxLength={120} autoComplete="name" value={form.full_name} onChange={(event) => update('full_name', sanitizeFullName(event.target.value))} required />
          </div>
          <div>
            <label className="form-label" htmlFor="account-birth-date">Fecha de nacimiento</label>
            <div className="account-date">
              <input id="account-birth-date" className="form-control" type="date" min={EARLIEST_BIRTH_DATE} max={TODAY_DATE} value={form.birth_date} aria-describedby="account-age" onChange={(event) => update('birth_date', event.target.value)} required />
              <span id="account-age" className="account-age" key={age ?? 'none'}>{age === null ? '' : `${age} años`}</span>
            </div>
          </div>
          {!user?.university_from_email && (
            <div>
              <label className="form-label" htmlFor="account-university">Universidad</label>
              <input id="account-university" className="form-control" maxLength={150} placeholder="Ej. Universidad Central" value={form.university} onChange={(event) => update('university', event.target.value)} />
            </div>
          )}
          <div className="account-actions">
            <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Guardando…' : 'Guardar'}</button>
            <button className="btn btn-outline-primary" type="button" disabled={saving} onClick={() => setForm(null)}>Cancelar</button>
          </div>
        </form>
      ) : (
        <dl className="account-facts">
          <div>
            <span className="account-icon" aria-hidden="true"><PuzzleIcon name="calendar" size={18} /></span>
            <dt>Fecha de nacimiento</dt>
            <dd>{formatBirthDate(user?.birth_date) || 'Sin completar'}</dd>
          </div>
          <div>
            <span className="account-icon" aria-hidden="true"><PuzzleIcon name="university" size={18} /></span>
            <dt>Universidad</dt>
            <dd>{user?.university || 'Sin completar'}</dd>
          </div>
        </dl>
      )}
      <p className="account-status" role="status">
        {saved && <span className="account-saved"><PuzzleIcon name="check" size={16} />Datos guardados</span>}
      </p>
    </section>
  )
}
