import { useRef, useState } from 'react'
import Seo from '../components/Seo'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import Toast from '../components/Toast'
import { CONTACT, maps, mapsEmbed, wa } from '../data/site'

const social = (icon, label, url) => {
  const hasLink = Boolean(url) && url !== '#'
  return {
    icon,
    label,
    value: hasLink ? 'Kunjungi profil' : 'Tautan segera hadir',
    href: hasLink ? url : undefined,
    external: hasLink,
    off: !hasLink,
  }
}

const INFO = [
  {
    icon: 'whatsapp',
    label: 'WhatsApp',
    value: CONTACT.waShow,
    href: wa('Halo PT Niskala Jagaddhita Teknokreasi, saya ingin berkonsultasi.'),
    external: true,
  },
  {
    icon: 'mail',
    label: 'Email',
    value: CONTACT.email,
    href: 'mailto:' + CONTACT.email,
  },
  {
    icon: 'pin',
    label: 'Alamat Kantor',
    value: CONTACT.addr,
    href: maps(),
    external: true,
  },
  { icon: 'clock', label: 'Jam Layanan', value: CONTACT.hours },
  social('instagram', 'Instagram', CONTACT.ig),
  social('linkedin', 'LinkedIn', CONTACT.li),
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', org: '', service: 'Transformasi Digital', message: '' })
  const [toast, setToast] = useState({ message: '', show: false })
  const toastTimer = useRef(null)

  const showToast = (message) => {
    setToast({ message, show: true })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 2800)
  }

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const copyAddress = async () => {
    const text = CONTACT.addr
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard tidak tersedia')
      await navigator.clipboard.writeText(text)
      showToast('Alamat berhasil disalin.')
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.cssText = 'position:fixed;top:-9999px;opacity:0'
      document.body.appendChild(area)
      area.select()
      try {
        document.execCommand('copy')
        showToast('Alamat berhasil disalin.')
      } catch {
        showToast('Alamat: ' + text)
      }
      document.body.removeChild(area)
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const message = form.message.trim()
    if (!name || !message) {
      showToast('Mohon isi nama dan pesan terlebih dahulu.')
      return
    }
    const text = `Halo PT Niskala Jagaddhita Teknokreasi,\nNama: ${name}\nInstansi: ${
      form.org.trim() || '-'
    }\nLayanan: ${form.service}\n\n${message}`
    showToast('Membuka WhatsApp…')
    setTimeout(() => window.open(wa(text), '_blank', 'noopener'), 500)
  }

  return (
    <>
      <Seo
        title="Kontak"
        description="Konsultasi awal gratis. Tulis pesan Anda dan kami akan melanjutkannya lewat WhatsApp."
      />

      <PageHero
        className="contact-hero"
        eyebrow="Kontak"
        title="Mari *berbincang* tentang kebutuhan Anda"
        desc="Konsultasi awal gratis. Tulis pesan Anda dan kami akan melanjutkannya lewat WhatsApp."
      />

      <section className="sec cream batik">
        <div className="container cgrid">
          <div className="cinfo">
            {INFO.map((item, i) => {
              const body = (
                <>
                  <span className="ico">
                    <Icon name={item.icon} />
                  </span>
                  <span>
                    <small>{item.label}</small>
                    <b>{item.value}</b>
                  </span>
                </>
              )
              return (
                <Reveal dir="l" key={item.label} delay={i * 0.08}>
                  {item.href ? (
                    <a
                      className="ci"
                      href={item.href}
                      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={`ci static ${item.off ? 'is-off' : ''}`}>{body}</div>
                  )}
                </Reveal>
              )
            })}
          </div>

          <Reveal as="form" dir="r" className="form" onSubmit={onSubmit} noValidate>
            <h3>Kirim Pesan</h3>
            <div className="f2">
              <div className="fld">
                <input
                  id="fn"
                  name="name"
                  placeholder=" "
                  value={form.name}
                  onChange={onChange}
                  required
                />
                <label htmlFor="fn">Nama lengkap</label>
              </div>
              <div className="fld">
                <input
                  id="fo"
                  name="org"
                  placeholder=" "
                  value={form.org}
                  onChange={onChange}
                />
                <label htmlFor="fo">Instansi / Perusahaan</label>
              </div>
            </div>
            <div className="fld">
              <select id="fs" name="service" value={form.service} onChange={onChange}>
                <option>Transformasi Digital</option>
                <option>Pelatihan</option>
                <option>Penyediaan Hardware</option>
                <option>Lainnya</option>
              </select>
              <label htmlFor="fs">Layanan yang diminati</label>
            </div>
            <div className="fld">
              <textarea
                id="fm"
                name="message"
                placeholder=" "
                value={form.message}
                onChange={onChange}
                required
              />
              <label htmlFor="fm">Pesan Anda</label>
            </div>
            <button className="btn mag" type="submit">
              Kirim via WhatsApp <Icon name="arrow" />
            </button>
            <p className="note">Pesan akan dibuka di WhatsApp dengan teks yang sudah terisi.</p>
          </Reveal>
        </div>

        <Reveal className="container map-show" dir="up" delay={0.1}>
          <div className="map-head">
            <div className="map-title">
              <span className="map-pin">
                <Icon name="pin" />
              </span>
              <div>
                <small>Lokasi Kantor</small>
                <h3>Purwakarta, Jawa Barat</h3>
              </div>
            </div>
            <div className="map-actions">
              <button type="button" className="map-copy" onClick={copyAddress}>
                <Icon name="copy" /> Salin alamat
              </button>
              <a
                className="map-open"
                href={maps()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka di Google Maps <Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="map-frame">
            <iframe
              title="Peta lokasi PT Niskala Jagaddhita Teknokreasi"
              src={mapsEmbed()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              className="map-hit"
              href={maps()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka lokasi kantor di Google Maps"
            />
            <span className="map-badge" aria-hidden="true">
              <i /> Kantor Pusat
            </span>
            <span className="map-hint" aria-hidden="true">
              Buka peta <Icon name="arrow" />
            </span>
          </div>
          <p className="map-foot">
            <Icon name="pin" />
            <span>{CONTACT.addr}</span>
          </p>
        </Reveal>
      </section>

      <Toast message={toast.message} show={toast.show} />
    </>
  )
}
