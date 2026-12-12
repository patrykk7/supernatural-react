import { useState } from 'react'

function Navbar({ darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header>
      <nav className="navbar">
        <div className="navbar-top">
          <a href="#hero" className="logo">
            Supernatural
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Otwórz lub zamknij menu nawigacji"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <a href="#o-serialu" onClick={handleLinkClick}>
              O serialu
            </a>
          </li>
          <li>
            <a href="#postacie" onClick={handleLinkClick}>
              Bohaterowie
            </a>
          </li>
          <li>
            <a href="#ciekawostki" onClick={handleLinkClick}>
              Ciekawostki
            </a>
          </li>
          <li>
            <a href="#quiz" onClick={handleLinkClick}>
              Quiz
            </a>
          </li>
        </ul>

        <button
          id="theme-btn"
          type="button"
          className="btn-theme"
          onClick={onToggleTheme}
        >
          {darkMode ? 'Tryb jasny' : 'Tryb ciemny'}
        </button>
      </nav>
    </header>
  )
}

export default Navbar
