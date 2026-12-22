/** Cabecera de las pantallas públicas: marca y acceso directo a emergencias. */
export function AuthTopbar() {
  return (
    <header className="login-topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">CS</span>
        <span>CiberSegura</span>
      </div>
      <a className="login-emergency" href="tel:911">
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
        </svg>
        ¿Peligro? 9-1-1
      </a>
    </header>
  )
}
