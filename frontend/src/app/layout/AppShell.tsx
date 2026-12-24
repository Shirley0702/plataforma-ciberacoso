import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../features/auth/context/AuthContext'
import { NavIcon } from './NavIcon'
import { SidebarCourseCard } from './SidebarCourseCard'

const linkGroups = [
  {
    label: 'Aprender',
    links: [
      { to: '/inicio', icon: 'home', label: 'Inicio' },
      { to: '/evaluacion', icon: 'assessment', label: 'Evaluación' },
      { to: '/curso', icon: 'course', label: 'Curso' },
    ],
  },
  {
    label: 'Apoyo',
    links: [
      { to: '/orientacion-privada', icon: 'guidance', label: 'Orientación privada' },
      { to: '/recursos', icon: 'resources', label: 'Recursos' },
    ],
  },
]

const pageTitles: Record<string, string> = {
  '/inicio': 'Inicio',
  '/evaluacion': 'Evaluación',
  '/orientacion-privada': 'Orientación privada',
  '/curso': 'Curso',
  '/recursos': 'Recursos',
  '/evaluar-plataforma': 'Evalúa la plataforma',
  '/mi-cuenta': 'Mi cuenta',
}

const pagesWithCurrentCourse = new Set(['/inicio', '/curso'])

export function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [courseMenuHovered, setCourseMenuHovered] = useState(false)
  const [courseMenuFocused, setCourseMenuFocused] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const mainContentRef = useRef<HTMLElement>(null)
  const focusedPathRef = useRef<string>(undefined)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const hasRoute = user?.has_diagnostic !== false
  // Sin ruta no hay curso que enfocar: el menú se queda abierto.
  const isCoursePage = location.pathname === '/curso' && hasRoute
  const courseMenuExpanded = isCoursePage && (courseMenuHovered || courseMenuFocused)
  const sidebarCollapsed = isCoursePage && !courseMenuExpanded

  useEffect(() => {
    const pageTitle = pageTitles[location.pathname] ?? 'CiberSegura'
    document.title = `${pageTitle} | CiberSegura`
    setMenuOpen(false)
    setCourseMenuHovered(false)
    setCourseMenuFocused(false)
  }, [location.pathname])

  // Con el menú abierto el contenido está inerte: el foco solo puede entrar cuando se cierra.
  useEffect(() => {
    if (focusedPathRef.current === location.pathname || menuOpen) return
    focusedPathRef.current = location.pathname
    mainContentRef.current?.focus()
  }, [location.pathname, menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  const handleLogout = async () => {
    await logout()
    navigate('/acceso')
  }

  return (
    <div className={`app-shell ${isCoursePage ? 'course-focus' : ''} ${courseMenuExpanded ? 'course-navigation-active' : ''}`}>
      <a className="skip-link" href="#contenido-principal" tabIndex={menuOpen ? -1 : undefined}>Saltar al contenido</a>
      <header className="mobile-header">
        <NavLink className="brand" to="/inicio" tabIndex={menuOpen ? -1 : undefined}>
          <span className="brand-mark" aria-hidden="true">CS</span>
          <span>CiberSegura</span>
          <span className="visually-hidden">Ir al inicio</span>
        </NavLink>
        <button
          className="menu-button"
          ref={menuButtonRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="navegacion-principal"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <NavIcon name="menu" size={22} />
          <span className="visually-hidden">{menuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
        </button>
      </header>

      <aside
        className={`sidebar ${menuOpen ? 'sidebar-open' : ''} ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}
        id="navegacion-principal"
        onMouseEnter={() => isCoursePage && setCourseMenuHovered(true)}
        onMouseLeave={() => isCoursePage && setCourseMenuHovered(false)}
        onFocusCapture={() => isCoursePage && setCourseMenuFocused(true)}
        onBlurCapture={(event) => {
          if (isCoursePage && !event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setCourseMenuFocused(false)
          }
        }}
      >
        <div className="sidebar-heading">
          <NavLink className="brand sidebar-brand" to="/inicio" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark" aria-hidden="true">CS</span>
            <span className="brand-label">CiberSegura</span>
            <span className="visually-hidden">Ir al inicio de CiberSegura</span>
          </NavLink>
        </div>
        <nav aria-label="Navegación principal">
          {linkGroups.map((group) => (
            <div className="nav-group" role="group" aria-labelledby={`nav-group-${group.label}`} key={group.label}>
              <span className="nav-group-label" id={`nav-group-${group.label}`}>{group.label}</span>
              {/* Antes de la evaluación no hay cursos que mostrar. */}
              {group.links.filter((link) => link.to !== '/curso' || hasRoute).map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  title={sidebarCollapsed ? link.label : undefined}
                  aria-label={sidebarCollapsed ? link.label : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon"><NavIcon name={link.icon} /></span>
                  <span className="nav-label">{link.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        {/* Inicio y Curso ya muestran el curso actual: un solo «Continuar» por pantalla.
            Va después de los enlaces para que no cambien de sitio entre páginas. */}
        {hasRoute && !pagesWithCurrentCourse.has(location.pathname) && (
          <SidebarCourseCard
            refreshKey={location.pathname}
            onNavigate={() => setMenuOpen(false)}
          />
        )}
        <div className="sidebar-footer">
          <NavLink
            className="user-chip"
            to="/mi-cuenta"
            title={sidebarCollapsed ? user?.full_name : undefined}
            aria-label={sidebarCollapsed ? `Mi cuenta: ${user?.full_name}` : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <span className="avatar">
              {user?.avatar_url
                ? <img src={user.avatar_url} alt="" />
                : <span aria-hidden="true">{user?.full_name?.charAt(0).toUpperCase() || 'U'}</span>}
            </span>
            <span>
              <strong>{user?.full_name}</strong>
              <small>{user && !user.birth_date ? 'Completa tu perfil' : 'Mi cuenta'}</small>
            </span>
          </NavLink>
          <button
            className="logout-button"
            type="button"
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
            onClick={() => void handleLogout()}
          >
            <NavIcon name="logout" size={18} />
          </button>
        </div>
      </aside>

      {menuOpen && <button className="menu-backdrop" type="button" aria-label="Cerrar menú" onClick={closeMenu} />}

      <main ref={mainContentRef} id="contenido-principal" className="main-content" tabIndex={-1} inert={menuOpen}>
        <Outlet />
      </main>
    </div>
  )
}
