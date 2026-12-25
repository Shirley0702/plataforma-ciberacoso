import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../../auth/context/AuthContext'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import { CertificatesCard } from '../components/CertificatesCard'
import { PasswordForm } from '../components/PasswordForm'
import { ProfileCard } from '../components/ProfileCard'

const SCENE = '/assets/course-videos/narrative/pieces/inicio/ruta.webp'

export function AccountPage() {
  const { user } = useAuth()
  const [changingPassword, setChangingPassword] = useState(false)
  const [passwordNotice, setPasswordNotice] = useState('')
  const changeRef = useRef<HTMLButtonElement>(null)
  const wasChanging = useRef(false)

  // Al cerrar el formulario, el foco vuelve al botón que lo abrió.
  useEffect(() => {
    if (!changingPassword && wasChanging.current) changeRef.current?.focus()
    wasChanging.current = changingPassword
  }, [changingPassword])

  return (
    <div className="page-wrap account-page">
      <header className="page-header">
        <h1>Mi cuenta</h1>
        <span className="page-chip"><PuzzleIcon name="lock" size={14} />Solo tú y la administración ven estos datos</span>
      </header>

      <section className="account-cover" aria-label="Tu perfil">
        <img src={SCENE} alt="" />
        <span className="account-initial" aria-hidden="true">{user?.full_name.charAt(0).toUpperCase() || 'U'}</span>
        <div>
          <h2>{user?.full_name || 'Tu nombre'}</h2>
          <p>{user?.email}</p>
        </div>
      </section>

      <div className="account-layout">
        <ProfileCard />
        <section className={`account-card account-password ${changingPassword ? 'is-open' : ''}`} aria-labelledby="account-password-title">
          <div className="account-card-head">
            <span className="account-icon" aria-hidden="true"><PuzzleIcon name="key" size={18} /></span>
            <h2 id="account-password-title">Contraseña</h2>
            {!changingPassword && (
              <button
                className="btn btn-outline-primary"
                type="button"
                ref={changeRef}
                aria-label="Cambiar contraseña"
                onClick={() => {
                  setPasswordNotice('')
                  setChangingPassword(true)
                }}
              >
                Cambiar
              </button>
            )}
          </div>
          <p className="account-status" role="status">
            {passwordNotice && <span className="account-saved"><PuzzleIcon name="check" size={16} />{passwordNotice}</span>}
          </p>
        </section>
        {changingPassword ? (
          <PasswordForm
            onCancel={() => setChangingPassword(false)}
            onChanged={(message) => {
              setPasswordNotice(message)
              setChangingPassword(false)
            }}
          />
        ) : <CertificatesCard />}
      </div>
    </div>
  )
}
