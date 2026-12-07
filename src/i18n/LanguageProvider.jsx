import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { UI } from './ui'
import { PAGES } from './pages'

const STORAGE_KEY = 'niskala-lang'
const LanguageContext = createContext(null)

export const LANGUAGES = [
  { code: 'id', short: 'ID', label: 'Indonesia', full: 'Bahasa Indonesia' },
  { code: 'en', short: 'EN', label: 'English', full: 'English' },
]

const isLang = (value) => value === 'id' || value === 'en'

function savedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    /* localStorage bisa diblokir */
  }
  return 'id'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(savedLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dataset.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* abaikan */
    }
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      ui: UI[lang],
      pages: PAGES[lang],
      setLang: (next) => setLangState(isLang(next) ? next : 'id'),
      toggle: () => setLangState((current) => (current === 'id' ? 'en' : 'id')),
    }),
    [lang]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang harus dipakai di dalam LanguageProvider')
  return ctx
}
