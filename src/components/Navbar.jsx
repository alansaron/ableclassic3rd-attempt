import { navItems } from '../data/siteContent'

function NavLink({ item, currentPath, navigate, onNavigate }) {
  const isActive =
    item.path === '/'
      ? currentPath === '/'
      : currentPath === item.path || currentPath.startsWith(`${item.path}/`)

  const handleClick = (event) => {
    event.preventDefault()
    navigate(item.path)
    onNavigate?.()
  }

  return (
    <a
      href={item.path}
      className={`nav-link ${isActive ? 'is-active' : ''}`}
      onClick={handleClick}
      aria-current={isActive ? 'page' : undefined}
    >
      {item.label}
    </a>
  )
}

export function Navbar({ currentPath, navigate, isMenuOpen, setIsMenuOpen }) {
  return (
    <header className="site-header">
      <div className="container nav-shell">
        <a
          href="/"
          className="brand"
          onClick={(event) => {
            event.preventDefault()
            navigate('/')
            setIsMenuOpen(false)
          }}
          aria-label="Abel Software home"
        >
          <img src="/abel-logo.png" alt="Abel Software logo" className="brand-mark" />
          <span className="brand-copy">
            <strong>Abel Software</strong>
            <small>Trusted Software Excellence</small>
          </span>
        </a>

        <button
          type="button"
          className={`menu-toggle ${isMenuOpen ? 'is-open' : ''}`}
          onClick={() => setIsMenuOpen((current) => !current)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-panel ${isMenuOpen ? 'is-open' : ''}`} aria-label="Primary">
          <div className="nav-links">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                item={item}
                currentPath={currentPath}
                navigate={navigate}
                onNavigate={() => setIsMenuOpen(false)}
              />
            ))}
          </div>
          <a
            href="/contact"
            className="button button-primary nav-cta"
            onClick={(event) => {
              event.preventDefault()
              navigate('/contact')
              setIsMenuOpen(false)
            }}
          >
            Book a Demo
          </a>
        </nav>
      </div>
    </header>
  )
}
