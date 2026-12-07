import { Link } from 'react-router-dom'
import { CONTACT, NAV, maps, wa } from '../data/site'
import { useLang } from '../i18n/LanguageProvider'
import Logo from './Logo'
import Icon from './Icon'
import PwaInstall from './PwaInstall'
import LanguageSwitcher from './LanguageSwitcher'

export default function Footer() {
  const { lang, ui } = useLang()
  const f = ui.footer
  const items = NAV[lang]

  const contactItems = [
    { icon: 'whatsapp', text: CONTACT.waShow, href: wa(f.waConsult), external: true },
    { icon: 'mail', text: CONTACT.email, href: 'mailto:' + CONTACT.email },
    { icon: 'pin', text: CONTACT.addr, href: maps(), external: true },
    { icon: 'clock', text: f.hours },
  ]

  const socials = [
    { icon: 'instagram', label: 'Instagram', href: CONTACT.ig },
    { icon: 'whatsapp', label: 'WhatsApp', href: wa(f.waConsult), external: true },
    { icon: 'mail', label: 'Email', href: 'mailto:' + CONTACT.email },
  ]

  return (
    <footer className="foot">
      <div className="container">
        <div className="fgrid">
          <div>
            <Link to="/" className="brand">
              <Logo size={46} />
              <span>
                <b>NISKALA JAGADDHITA</b>
                <small>TEKNOKREASI</small>
              </span>
            </Link>
            <p className="tag2">{f.tagline}</p>
            <div className="foot-social">
              {socials.map((social) => {
                const active = social.href && social.href !== '#'
                return active ? (
                  <a
                    key={social.label}
                    className={`soc soc-${social.icon}`}
                    href={social.href}
                    aria-label={social.label}
                    {...(social.external || social.href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <Icon name={social.icon} />
                  </a>
                ) : (
                  <span
                    key={social.label}
                    className={`soc off soc-${social.icon}`}
                    aria-label={`${social.label} ${f.unlinked}`}
                    title={`${social.label} ${f.unlinked}`}
                  >
                    <Icon name={social.icon} />
                  </span>
                )
              })}
            </div>
            <LanguageSwitcher variant="footer" />
          </div>
          <div>
            <h5>{f.pages}</h5>
            <ul>
              {items.map(([to, label]) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>{f.services}</h5>
            <ul>
              <li>
                <Link to="/layanan">{f.serviceDigital}</Link>
              </li>
              <li>
                <Link to="/pelatihan">{f.serviceTraining}</Link>
              </li>
              <li>
                <Link to="/hardware">{f.serviceHardware}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h5>{f.contact}</h5>
            <ul className="foot-contact">
              {contactItems.map((item) => (
                <li key={item.text} className={item.icon ? `fc-${item.icon}` : undefined}>
                  <Icon name={item.icon} />
                  {item.href ? (
                    <a href={item.href} {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      {item.text}
                    </a>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="copy">
          <span>© {new Date().getFullYear()} PT Niskala Jagaddhita Teknokreasi.</span>
          <span className="copy-right">
            <span>{f.location}</span>
            <PwaInstall />
          </span>
        </div>
      </div>
    </footer>
  )
}
