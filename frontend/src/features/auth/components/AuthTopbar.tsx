import { BrandMark } from '../../../shared/components/BrandMark'

/** Cabecera de las pantallas públicas: marca de la plataforma. */
export function AuthTopbar() {
  return (
    <header className="login-topbar">
      <div className="brand">
        <BrandMark />
        <span>CiberSegura</span>
      </div>
    </header>
  )
}
