import { Link } from 'react-router-dom'
import { CONTACT, NAV, maps, wa } from '../data/site'
import Logo from './Logo'
import Icon from './Icon'
import PwaInstall from './PwaInstall'

const CONTACT_ITEMS = [
  { icon: 'whatsapp', text: CONTACT.waShow, href: wa('Halo PT Niskala Jagaddhita Teknokreasi, saya ingin berkonsultasi.'), external: true },
  { icon: 'mail', text: CONTACT.email, href: 'mailto:' + CONTACT.email },
  { icon: 'pin', text: CONTACT.addr, href: maps(), external: true },
  { icon: 'clock', text: CONTACT.hours },
]

const SOCIALS = [
  { icon: 'instagram', label: 'Instagram', href: CONTACT.ig },
  { icon: 'linkedin', label: 'LinkedIn', href: CONTACT.li },
  { icon: 'whatsapp', label: 'WhatsApp', href: wa('Halo PT Niskala Jagaddhita Teknokreasi, saya ingin berkonsultasi.'), external: true },
  { icon: 'mail', label: 'Email', href: 'mailto:' + CONTACT.email },
]

export default function Footer() {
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
            <p className="tag2">Bersama Membangun Kejayaan melalui Inovasi</p>
            <div className="foot-social">
              {SOCIALS.map((social) => {
                const active = social.href && social.href !== '#'
                return active ? (
                  <a
                    key={social.label}
                    className="soc"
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
                    className="soc off"
                    aria-label={`${social.label} belum ditautkan`}
                    title={`${social.label} belum ditautkan`}
                  >
                    <Icon name={social.icon} />
                  </span>
                )
              })}
            </div>
          </div>
          <div>
            <h5>Halaman</h5>
            <ul>
              {NAV.map(([to, label]) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Layanan</h5>
            <ul>
              <li>
                <Link to="/layanan">Transformasi Digital</Link>
              </li>
              <li>
                <Link to="/pelatihan">Pelatihan</Link>
              </li>
              <li>
                <Link to="/hardware">Penyediaan Hardware</Link>
              </li>
            </ul>
          </div>
          <div>
            <h5>Kontak</h5>
            <ul className="foot-contact">
              {CONTACT_ITEMS.map((item) => (
                <li key={item.text}>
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
            <span>Purwakarta · Jawa Barat</span>
            <PwaInstall />
          </span>
        </div>
      </div>
    </footer>
  )
}
