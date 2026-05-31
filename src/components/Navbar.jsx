import { useState, useEffect } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Catálogo', 'Géneros', 'Rarezas', 'Nosotros', 'Contacto']

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#hero" className="nav-logo">
          <span className="logo-g">G</span>roove
          <span className="logo-amp"> &amp; </span>Co.
        </a>

        <ul className="nav-links">
          {links.map(l => (
            <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
          ))}
        </ul>

        <button
          className="nav-cta"
          onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}
        >
          Visitar tienda
        </button>

        <button
          className="nav-toggle"
          onClick={() => setOpen(true)}
          aria-label="Abrir menú"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
            <line x1="3" y1="7" x2="21" y2="7" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="17" x2="15" y2="17" />
          </svg>
        </button>
      </nav>

      {open && (
        <div className="mobile-overlay">
          <button className="mobile-close" onClick={() => setOpen(false)} aria-label="Cerrar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
              <line x1="4" y1="4" x2="20" y2="20" />
              <line x1="20" y1="4" x2="4" y2="20" />
            </svg>
          </button>
          <ul>
            {links.map(l => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
