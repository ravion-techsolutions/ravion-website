import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react'
import { CONTACT, telLink } from '../utils/whatsapp'

const links = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Services', hash: '#services' },
  { label: 'Process', hash: '#process' },
  { label: 'Contact', hash: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      const offsets = links.map((link) => {
        const el = document.querySelector(link.hash)
        return { hash: link.hash, top: el ? el.getBoundingClientRect().top : Infinity }
      })
      const current = offsets
        .filter((item) => item.top <= 140)
        .sort((a, b) => b.top - a.top)[0]
      if (current) setActive(current.hash)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <Link to="/#home" className="brand" aria-label="Ravion Technologies — home">
            <img src="/logo.png" alt="" className="brand__logo" aria-hidden="true" />
            <span className="brand__text">
              Ravion
              <small>Technologies</small>
            </span>
          </Link>

          <nav className="navbar__links" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.hash}
                to={`/${link.hash}`}
                className={`navbar__link ${active === link.hash ? 'is-active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="navbar__actions">
            <Link to="/#contact" className="btn btn--primary btn--sm btn--nav">
              Get in Touch
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="icon-btn navbar__toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.hash}
              to={`/${link.hash}`}
              className={`mobile-menu__link ${active === link.hash ? 'is-active' : ''}`}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              {link.label}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </nav>

        <div className="mobile-menu__footer">
          <Link
            to="/#contact"
            className="btn btn--primary btn--full"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            Get in Touch
          </Link>
          {CONTACT.phones.map((phone) => (
            <a
              key={phone.tel}
              href={telLink(phone.tel)}
              className="mobile-menu__contact"
              tabIndex={menuOpen ? 0 : -1}
            >
              <Phone aria-hidden="true" />
              {phone.display}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
