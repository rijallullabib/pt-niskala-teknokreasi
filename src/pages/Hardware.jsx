import { useMemo, useState } from 'react'
import Seo from '../components/Seo'
import Icon from '../components/Icon'
import SplitText from '../components/SplitText'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import Steps from '../components/Steps'
import CtaBand from '../components/CtaBand'
import {
  HARDWARE,
  HARDWARE_CATEGORIES,
  HARDWARE_FILTERS,
  HARDWARE_PERKS,
  PROCUREMENT_STEPS,
} from '../data/hardware'
import { wa } from '../data/site'
import { useLang } from '../i18n/LanguageProvider'

const HERO_ICONS = ['laptop', 'server', 'shield', 'network', 'chip', 'proj']

export default function Hardware() {
  const [filter, setFilter] = useState('Semua')
  const { lang, pages } = useLang()
  const t = pages.hardware
  const categories = HARDWARE_CATEGORIES[lang]
  const items = HARDWARE[lang]

  const visible = useMemo(
    () => items.filter((item) => filter === 'Semua' || item.category === filter),
    [items, filter]
  )

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDesc} />

      <PageHero
        className="two hardware-hero"
        eyebrow={t.eyebrow}
        title={t.title}
        desc={t.desc}
        particles={false}
        action={
          <a className="btn" href="#hardware-catalog">
            {t.more} <Icon name="arrow" />
          </a>
        }
        side={
          <Reveal className="hw-tiles" delay={0.3}>
            {HERO_ICONS.map((icon, i) => (
              <div className="hw-tile" key={icon}>
                <Icon name={icon} />
                <span>{t.tiles[i]}</span>
              </div>
            ))}
          </Reveal>
        }
      />

      <section className="sec cream" id="hardware-catalog">
        <div className="container">
          <div className="tabs rv in">
            {HARDWARE_FILTERS.map((tab) => (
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
          <div className="hw" key={`${lang}-${filter}`}>
            {visible.map((item, i) => (
              <article className="hc2" key={item.title} style={{ '--d': `${i * 0.06}s` }}>
                <span className="ico">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="pills">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a
                  className="lnk"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={wa(t.waQuote + item.title)}
                >
                  {t.quote} <Icon name="arrow" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark2">
        <div className="container">
          <div className="head c">
            <Reveal as="span" className="eyebrow">
              {t.whyEyebrow}
            </Reveal>
            <SplitText as="h2" className="h2" text={t.whyTitle} />
          </div>
          <div className="perk">
            {HARDWARE_PERKS[lang].map(([icon, title, desc], i) => (
              <Reveal key={title} delay={i * 0.12}>
                <Icon name={icon} />
                <h4>{title}</h4>
                <p>{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="head c">
            <Reveal as="span" className="eyebrow">
              {t.flowEyebrow}
            </Reveal>
            <SplitText as="h2" className="h2" text={t.flowTitle} />
          </div>
          <Steps items={PROCUREMENT_STEPS[lang]} />
        </div>
      </section>

      <CtaBand title={t.ctaTitle} button={t.ctaButton} />
    </>
  )
}
