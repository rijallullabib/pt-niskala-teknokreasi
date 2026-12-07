import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SUFFIX = 'PT Niskala Jagaddhita Teknokreasi'

function setMeta(selector, attrs, content) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value))
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** Mengatur title, description, canonical, dan meta sosial per halaman. */
export default function Seo({ title, description, noindex = false }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title ? `${title} — ${SUFFIX}` : SUFFIX
    const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
    const url = window.location.origin + path

    document.title = fullTitle
    setCanonical(url)
    setMeta(
      'meta[name="robots"]',
      { name: 'robots' },
      noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'
    )
    setMeta('meta[name="description"]', { name: 'description' }, description)
    setMeta('meta[property="og:title"]', { property: 'og:title' }, fullTitle)
    setMeta('meta[property="og:description"]', { property: 'og:description' }, description)
    setMeta('meta[property="og:url"]', { property: 'og:url' }, url)
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, fullTitle)
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description)
  }, [title, description, pathname, noindex])

  return null
}
