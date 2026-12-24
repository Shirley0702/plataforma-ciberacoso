import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { PasswordInput } from '../../auth/components/PasswordInput'
import { useAuth } from '../../auth/context/AuthContext'
import { calculateAge, EARLIEST_BIRTH_DATE, sanitizeFullName, TODAY_DATE } from '../../auth/registrationValidation'
import { api, getErrorMessage, tokenStorage } from '../../../shared/api/httpClient'
import { getPasswordRules, type ProfileForm } from '../utils/accountSummary'


type AccountTab = 'perfil' | 'seguridad'

const EMPTY_PASSWORD_FORM = {
  current_password: '',
  new_password: '',
  confirm_password: '',
}

const TABS: { id: AccountTab; label: string; icon: 'person' | 'shield' }[] = [
  { id: 'perfil', label: 'Perfil', icon: 'person' },
  { id: 'seguridad', label: 'Seguridad', icon: 'shield' },
]


function AccountIcon({ name, size = 16 }: { name: 'person' | 'shield' | 'lock' | 'check'; size?: number }) {
  const paths = {
    person: <><circle cx="12" cy="8" r="3" /><path d="M6 21c.5-5 2.5-7 6-7s5.5 2 6 7" /></>,
    shield: <path d="M12 3 5 6v5c0 4.6 2.6 8 7 10 4.4-2 7-5.4 7-10V6z" />,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}


export function AccountPage() {
  const { user, refreshUser } = useAuth()
  const savedProfile = useMemo<ProfileForm>(() => ({
    full_name: user?.full_name ?? '',
    birth_date: user?.birth_date ?? '',
    university: user?.university ?? '',
  }), [user?.full_name, user?.birth_date, user?.university])
  const [tab, setTab] = useState<AccountTab>('perfil')
  const [profile, setProfile] = useState<ProfileForm>(savedProfile)
  const [profileStatus, setProfileStatus] = useState({ error: '', success: '' })
  const [passwords, setPasswords] = useState(EMPTY_PASSWORD_FORM)
  const [passwordStatus, setPasswordStatus] = useState({ error: '', success: '' })
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)
  const [syncAfterSave, setSyncAfterSave] = useState(false)
  const savedNoticeRef = useRef<HTMLParagraphElement>(null)
  const currentAge = calculateAge(profile.birth_date)
  const passwordRules = getPasswordRules(passwords.new_password)
  const passwordsMatch = Boolean(passwords.confirm_password) && passwords.confirm_password === passwords.new_password
  const isDirty = (Object.keys(profile) as (keyof ProfileForm)[])
    .some((field) => profile[field] !== savedProfile[field])

  useEffect(() => {
    if (!syncAfterSave) return
    setProfile(savedProfile)
    setSyncAfterSave(false)
  }, [savedProfile, syncAfterSave])

  // «Guardar» y «Descartar» desaparecen al usarse; el foco pasa al aviso para no perder el sitio.
  useEffect(() => {
    if (profileStatus.success && !isDirty) savedNoticeRef.current?.focus()
  }, [isDirty, profileStatus.success])

  const updateProfile = (field: keyof ProfileForm, value: string) => {
    setProfile((current) => ({ ...current, [field]: value }))
    setProfileStatus({ error: '', success: '' })
  }

  const discardChanges = () => {
    setProfile(savedProfile)
    setProfileStatus({ error: '', success: '' })
    document.getElementById('account-tab-perfil')?.focus()
  }

  const saveProfile = async (event: FormEvent) => {
    event.preventDefault()
    setProfileStatus({ error: '', success: '' })
    if (profile.full_name.trim().split(/\s+/).length < 2) {
      setProfileStatus({ error: 'Ingresa al menos un nombre y un apellido.', success: '' })
      return
    }
    setSavingProfile(true)
    try {
      await api.patch('/users/profile/', {
        full_name: profile.full_name.trim(),
        birth_date: profile.birth_date,
        university: profile.university.trim(),
      })
      await refreshUser()
      setSyncAfterSave(true)
      setProfileStatus({ error: '', success: 'Tu información se guardó.' })
    } catch (error) {
      setProfileStatus({ error: getErrorMessage(error), success: '' })
    } finally {
      setSavingProfile(false)
    }
  }

  const changePassword = async (event: FormEvent) => {
    event.preventDefault()
    setPasswordStatus({ error: '', success: '' })
    if (passwords.new_password !== passwords.confirm_password) {
      setPasswordStatus({ error: 'Las contraseñas nuevas no coinciden.', success: '' })
      return
    }
    setSavingPassword(true)
    try {
      const { data } = await api.post<{ detail: string; access?: string; refresh?: string }>(
        '/users/password/',
        passwords,
      )
      if (data.access) tokenStorage.save(data.access, data.refresh)
      setPasswords(EMPTY_PASSWORD_FORM)
      setPasswordStatus({ error: '', success: data.detail })
    } catch (error) {
      setPasswordStatus({ error: getErrorMessage(error), success: '' })
    } finally {
      setSavingPassword(false)
    }
  }

  const moveTab = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next = tab === 'perfil' ? 'seguridad' : 'perfil'
    setTab(next)
    document.getElementById(`account-tab-${next}`)?.focus()
  }

  return (
    <div className="page-wrap account-page">
      <header className="page-header">
        <h1>Mi cuenta</h1>
        <span className="page-chip"><AccountIcon name="lock" size={14} />Solo tú y la administración ven estos datos</span>
      </header>

      <div className="account-layout">
        <aside className="account-id-card" aria-label="Tu perfil">
          <span className="account-initial" aria-hidden="true">{profile.full_name.charAt(0).toUpperCase() || 'U'}</span>
          <h2>{savedProfile.full_name || 'Tu nombre'}</h2>
          <p className="account-email"><AccountIcon name="lock" size={13} /><span className="visually-hidden">Correo, no se puede cambiar: </span>{user?.email}</p>
        </aside>

        <section className="account-panel">
          <div className="account-tabs" role="tablist" aria-label="Secciones de tu cuenta">
            {TABS.map((item) => (
              <button
                key={item.id}
                id={`account-tab-${item.id}`}
                className={tab === item.id ? 'is-active' : ''}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                aria-controls={`account-panel-${item.id}`}
                tabIndex={tab === item.id ? 0 : -1}
                onClick={() => setTab(item.id)}
                onKeyDown={moveTab}
              >
                <AccountIcon name={item.icon} />
                {item.label}
              </button>
            ))}
          </div>

          {tab === 'perfil' ? (
            <div id="account-panel-perfil" role="tabpanel" aria-labelledby="account-tab-perfil">
            <form
              className="account-tab-panel"
              onSubmit={saveProfile}
            >
              {profileStatus.error && <div className="alert alert-danger" role="alert">{profileStatus.error}</div>}
              <div className="account-form-grid">
                <div>
                  <label className="form-label" htmlFor="account-full-name">Nombre completo</label>
                  <input id="account-full-name" className="form-control" maxLength={120} autoComplete="name" value={profile.full_name} onChange={(event) => updateProfile('full_name', sanitizeFullName(event.target.value))} required />
                </div>
                <div>
                  <label className="form-label" htmlFor="account-birth-date">Fecha de nacimiento</label>
                  <div className="account-date">
                    <input id="account-birth-date" className="form-control" type="date" min={EARLIEST_BIRTH_DATE} max={TODAY_DATE} value={profile.birth_date} aria-describedby="account-age" onChange={(event) => updateProfile('birth_date', event.target.value)} required />
                    <span id="account-age" className="account-age" key={currentAge ?? 'none'}>
                      {currentAge === null ? '' : `${currentAge} años`}
                    </span>
                  </div>
                </div>
                <div className="account-form-full">
                  <label className="form-label" htmlFor="account-university">Universidad</label>
                  {user?.university_from_email ? (
                    <div className="account-locked">
                      <output id="account-university" className="form-control" aria-describedby="account-university-help">{profile.university}</output>
                      <AccountIcon name="lock" />
                      <div id="account-university-help" className="form-text">Según tu correo</div>
                    </div>
                  ) : (
                    <input id="account-university" className="form-control" maxLength={150} placeholder="Ej. Universidad Central" value={profile.university} onChange={(event) => updateProfile('university', event.target.value)} />
                  )}
                </div>
              </div>
              {isDirty ? (
                <div className="account-save-bar">
                  <span className="account-save-dot" aria-hidden="true" />
                  <strong>Cambios sin guardar</strong>
                  <button className="btn btn-outline-primary" type="button" onClick={discardChanges} disabled={savingProfile}>Descartar</button>
                  <button className="btn btn-primary" type="submit" disabled={savingProfile}>
                    {savingProfile ? 'Guardando…' : 'Guardar cambios'}
                  </button>
                </div>
              ) : profileStatus.success ? (
                <p className="account-saved" ref={savedNoticeRef} role="status" tabIndex={-1}><AccountIcon name="check" />{profileStatus.success}</p>
              ) : null}
            </form>
            </div>
          ) : (
            <div id="account-panel-seguridad" role="tabpanel" aria-labelledby="account-tab-seguridad">
            <form
              className="account-tab-panel account-security"
              onSubmit={changePassword}
            >
              {passwordStatus.error && <div className="alert alert-danger" role="alert">{passwordStatus.error}</div>}
              {passwordStatus.success && <p className="account-saved" role="status"><AccountIcon name="check" />{passwordStatus.success}</p>}
              <div>
                <label className="form-label" htmlFor="current-password">Contraseña actual</label>
                <PasswordInput id="current-password" className="form-control" autoComplete="current-password" value={passwords.current_password} onChange={(event) => setPasswords((current) => ({ ...current, current_password: event.target.value }))} required />
              </div>
              <div>
                <label className="form-label" htmlFor="new-password">Nueva contraseña</label>
                <PasswordInput id="new-password" className="form-control" minLength={10} maxLength={128} autoComplete="new-password" aria-describedby="password-rules" value={passwords.new_password} onChange={(event) => setPasswords((current) => ({ ...current, new_password: event.target.value }))} required />
              </div>
              <div className="account-rules" id="password-rules">
                <strong>Tu nueva contraseña</strong>
                <ul>
                  {passwordRules.rules.map((rule) => (
                    <li key={rule.label} className={rule.ok ? 'is-ok' : ''}>
                      <span className="account-rule-check" aria-hidden="true">{rule.ok && <AccountIcon name="check" size={13} />}</span>
                      {rule.label}
                      <span className="visually-hidden">{rule.ok ? ': cumplido' : ': pendiente'}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <label className="form-label" htmlFor="confirm-new-password">Repite la nueva contraseña</label>
                <PasswordInput id="confirm-new-password" className="form-control" autoComplete="new-password" aria-describedby="password-match" value={passwords.confirm_password} onChange={(event) => setPasswords((current) => ({ ...current, confirm_password: event.target.value }))} required />
                <p id="password-match" className={`account-match ${passwordsMatch ? 'is-ok' : ''}`} aria-live="polite">
                  {passwords.confirm_password ? (passwordsMatch ? '✓ Coinciden' : 'Aún no coinciden') : ''}
                </p>
              </div>
              <button className="btn btn-primary" type="submit" disabled={savingPassword}>
                {savingPassword ? 'Actualizando…' : 'Actualizar contraseña'}
              </button>
            </form>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
