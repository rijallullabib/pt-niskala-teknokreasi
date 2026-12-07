import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV } from '../data/site'
import { useLang } from '../i18n/LanguageProvider'
import Logo from './Logo'
import Icon from './Icon'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { lang, ui } = useLang()
  const items = NAV[lang]

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`nav ${pathname === '/' ? 'home-nav' : ''} ${scrolled ? 'sc' : ''}`}>
        <div className="container">
          <Link to="/" className="brand" aria-label={ui.brandHome}>
            <Logo size={44} />
            <span>
              <b>NISKALA JAGADDHITA</b>
              <small>TEKNOKREASI</small>
            </span>
          </Link>
          <nav className="links">
            {items.slice(0, 5).map(([to, label]) => (
              <Link key={to} to={to} className={pathname === to ? 'on' : ''}>
                {label}
              </Link>
            ))}
            <LanguageSwitcher variant="nav" />
            <Link to="/kontak" className="btn nav-cta">
              <Icon name="whatsapp" /> {ui.contactUs}
            </Link>
          </nav>
          <button
            className={`burger ${open ? 'open' : ''}`}
            aria-label={ui.menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <i />
          </button>
        </div>
      </header>

      <nav className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        {items.map(([to, label]) => (
          <Link
            key={to}
            to={to}
            className={pathname === to ? 'on' : ''}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
        <LanguageSwitcher variant="drawer" />
      </nav>
    </>
  )
}
