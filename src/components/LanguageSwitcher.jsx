import Icon from './Icon'
import { LANGUAGES, useLang } from '../i18n/LanguageProvider'

/**
 * Sakelar bahasa bergaya emas. Varian: nav (kompak), drawer, footer.
 */
export default function LanguageSwitcher({ variant = 'nav' }) {
  const { lang, setLang, ui } = useLang()

  return (
    <div
      className={`lang lang-${variant}`}
      data-lang={lang}
      role="group"
      aria-label={ui.languageHint}
    >
      {variant === 'footer' ? <span className="lang-label">{ui.language}</span> : null}
      <Icon name="globe" className="lang-globe" />
      <div className="lang-track">
        <span className="lang-knob" aria-hidden="true" />
        {LANGUAGES.map((item) => {
          const active = item.code === lang
          return (
            <button
              key={item.code}
              type="button"
              className={`lang-opt ${active ? 'on' : ''}`}
              aria-pressed={active}
              aria-label={item.full}
              title={item.full}
              onClick={() => setLang(item.code)}
            >
              {item.short}
            </button>
          )
        })}
      </div>
    </div>
  )
}
