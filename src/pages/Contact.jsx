import { useRef, useState } from 'react'
import Seo from '../components/Seo'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import Toast from '../components/Toast'
import { CONTACT, maps, mapsEmbed, wa } from '../data/site'
import { useLang } from '../i18n/LanguageProvider'

export default function Contact() {
  const { ui, pages } = useLang()
  const t = pages.contact
  const [form, setForm] = useState({ name: '', org: '', service: 'digital', message: '' })
  const [toast, setToast] = useState({ message: '', show: false })
  const toastTimer = useRef(null)

  const social = (icon, label, url) => {
    const hasLink = Boolean(url) && url !== '#'
    return {
      icon,
      label,
      value: hasLink ? t.socialValue : t.socialSoon,
      href: hasLink ? url : undefined,
      external: hasLink,
      off: !hasLink,
    }
  }

  const INFO = [
    {
      icon: 'whatsapp',
      label: t.labels.whatsapp,
      value: CONTACT.waShow,
      href: wa(t.waConsult),
      external: true,
    },
    {
      icon: 'mail',
      label: t.labels.email,
      value: CONTACT.email,
      href: 'mailto:' + CONTACT.email,
    },
    {
      icon: 'pin',
      label: t.labels.address,
      value: CONTACT.addr,
      href: maps(),
      external: true,
    },
    { icon: 'clock', label: t.labels.hours, value: ui.footer.hours },
    social('instagram', t.labels.instagram, CONTACT.ig),
  ]

  const showToast = (message) => {
    setToast({ message, show: true })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast((current) => ({ ...current, show: false })), 2800)
  }

  const onChange = (e) => setForm((current) => ({ ...current, [e.target.name]: e.target.value }))

  const copyAddress = async () => {
    const text = CONTACT.addr
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard tidak tersedia')
      await navigator.clipboard.writeText(text)
      showToast(t.copyOk)
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.cssText = 'position:fixed;top:-9999px;opacity:0'
      document.body.appendChild(area)
      area.select()
      try {
        document.execCommand('copy')
        showToast(t.copyOk)
      } catch {
        showToast(t.copyFail + text)
      }
      document.body.removeChild(area)
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const message = form.message.trim()
    if (!name || !message) {
      showToast(t.required)
      return
    }
    const service = t.options.find((option) => option.value === form.service)?.label || ''
    const text = `${t.waIntro}\n${t.waName}: ${name}\n${t.waOrg}: ${
      form.org.trim() || '-'
    }\n${t.waService}: ${service}\n\n${message}`
    showToast(t.opening)
    setTimeout(() => window.open(wa(text), '_blank', 'noopener'), 500)
  }

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDesc} />

      <PageHero
        className="contact-hero"
        eyebrow={t.eyebrow}
        title={t.title}
        desc={t.desc}
      />

      <section className="sec cream batik">
        <div className="container cgrid">
          <div className="cinfo">
            {INFO.map((item, i) => {
              const body = (
                <>
                  <span className={`ico ico-${item.icon}`}>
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
            <h3>{t.formTitle}</h3>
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
                <label htmlFor="fn">{t.name}</label>
              </div>
              <div className="fld">
                <input
                  id="fo"
                  name="org"
                  placeholder=" "
                  value={form.org}
                  onChange={onChange}
                />
                <label htmlFor="fo">{t.org}</label>
              </div>
            </div>
            <div className="fld">
              <select id="fs" name="service" value={form.service} onChange={onChange}>
                {t.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <label htmlFor="fs">{t.service}</label>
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
              <label htmlFor="fm">{t.message}</label>
            </div>
            <button className="btn mag" type="submit">
              {t.submit} <Icon name="arrow" />
            </button>
            <p className="note">{t.note}</p>
          </Reveal>
        </div>

        <Reveal className="container map-show" dir="up" delay={0.1}>
          <div className="map-head">
            <div className="map-title">
              <span className="map-pin">
                <Icon name="pin" />
              </span>
              <div>
                <small>{t.mapEyebrow}</small>
                <h3>{t.mapCity}</h3>
              </div>
            </div>
            <div className="map-actions">
              <button type="button" className="map-copy" onClick={copyAddress}>
                <Icon name="copy" /> {t.copyAddress}
              </button>
              <a
                className="map-open"
                href={maps()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.openMaps} <Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="map-frame">
            <iframe
              title={t.mapTitle}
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
              aria-label={t.mapAria}
            />
            <span className="map-badge" aria-hidden="true">
              <i /> {t.mapBadge}
            </span>
            <span className="map-hint" aria-hidden="true">
              {t.mapHint} <Icon name="arrow" />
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
