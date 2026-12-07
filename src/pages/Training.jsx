import { useMemo, useState } from 'react'
import Seo from '../components/Seo'
import Icon from '../components/Icon'
import SplitText from '../components/SplitText'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import { TRAINING, TRAINING_CATEGORIES, TRAINING_FORMATS } from '../data/training'
import { wa } from '../data/site'
import { useLang } from '../i18n/LanguageProvider'

export default function Training() {
  const [filter, setFilter] = useState('Semua')
  const { lang, pages } = useLang()
  const t = pages.training
  const categories = TRAINING_CATEGORIES[lang]
  const items = TRAINING[lang]
  const formats = TRAINING_FORMATS[lang]

  const visible = useMemo(
    () => items.filter((item) => filter === 'Semua' || item.category === filter),
    [items, filter]
  )

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDesc} />

      <PageHero
        className="training-hero"
        eyebrow={t.eyebrow}
        title={t.title}
        desc={t.desc}
        particles={false}
      />

      <section className="sec cream">
        <div className="container">
          <div className="tabs rv in">
            {Object.keys(categories).map((tab) => (
              <button
                key={tab}
                className={filter === tab ? 'on' : ''}
                onClick={() => setFilter(tab)}
                aria-pressed={filter === tab}
              >
                {categories[tab]}
              </button>
            ))}
          </div>
          <div className="tgrid" key={`${lang}-${filter}`}>
            {visible.map((item, i) => (
              <article className="tc" key={item.title} style={{ '--d': `${i * 0.06}s` }}>
                <div className="top">
                  <span className="ico">
                    <Icon name={item.icon} />
                  </span>
                  <span className="tag">{categories[item.category]}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div className="meta">
                  <span>
                    <Icon name="clock" />
                    {item.duration}
                  </span>
                  <span>
                    <Icon name="users" />
                    {item.format}
                  </span>
                </div>
                <details>
                  <summary>{t.modules}</summary>
                  <ul>
                    {item.modules.map((m) => (
                      <li key={m}>
                        <Icon name="check" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </details>
                <a
                  className="lnk"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={wa(t.waInterest + item.title)}
                >
                  {t.ask} <Icon name="arrow" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="container">
          <div className="head c">
            <Reveal as="span" className="eyebrow">
              {t.formatsEyebrow}
            </Reveal>
            <SplitText as="h2" className="h2" text={t.formatsTitle} />
          </div>
          <div className="fmt">
            {formats.map(([icon, title, desc], i) => (
              <Reveal key={title} delay={i * 0.1}>
                <Icon name={icon} />
                <h4>{title}</h4>
                <p>{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={t.ctaTitle} button={t.ctaButton} />
    </>
  )
}
