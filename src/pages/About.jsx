import { useState } from 'react'
import Seo from '../components/Seo'
import Icon from '../components/Icon'
import SplitText from '../components/SplitText'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import { useLang } from '../i18n/LanguageProvider'

function FlipCard({ item }) {
  const [flipped, setFlipped] = useState(false)
  const [label, meaning, desc] = item
  return (
    <div className={`flip ${flipped ? 'fl' : ''}`} onClick={() => setFlipped((v) => !v)}>
      <div className="in2">
        <div className="fa">
          <small>{meaning}</small>
          <h3>{label}</h3>
        </div>
        <div className="fb">
          <h4>{label}</h4>
          <p>{desc}</p>
        </div>
      </div>
    </div>
  )
}

export default function About() {
  const { pages } = useLang()
  const t = pages.about

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDesc} />

      <PageHero
        className="about-hero"
        eyebrow={t.eyebrow}
        title={t.title}
        desc={t.desc}
        particles={false}
      />

      <section className="sec cream batik">
        <div className="container">
          <div className="head">
            <Reveal as="span" className="eyebrow">
              {t.namesEyebrow}
            </Reveal>
            <SplitText as="h2" className="h2" text={t.namesTitle} />
            <Reveal as="p" className="lead" delay={0.3}>
              {t.namesLead}
            </Reveal>
          </div>
          <div className="flips">
            {t.names.map((item, i) => (
              <Reveal key={item[0]} delay={i * 0.15}>
                <FlipCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="container vm">
          <div className="sticky">
            <Reveal as="span" className="eyebrow">
              {t.vmEyebrow}
            </Reveal>
            <SplitText as="h2" className="h2" text={t.vmTitle} />
            <Reveal as="p" className="lead" delay={0.3}>
              {t.vmLead}
            </Reveal>
          </div>
          <ul className="mis">
            {t.misi.map((m, i) => (
              <Reveal as="li" dir="r" key={m} delay={i * 0.08}>
                <b>0{i + 1}</b>
                <span>{m}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="head c">
            <Reveal as="span" className="eyebrow">
              {t.valuesEyebrow}
            </Reveal>
            <SplitText as="h2" className="h2" text={t.valuesTitle} />
          </div>
          <Reveal className="vals">
            {t.values.map(([icon, title, desc]) => (
              <div className="val" key={title}>
                <Icon name={icon} />
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec cream">
        <div className="container logo-m">
          <Reveal className="brand-plate" style={{ maxWidth: 360 }}>
            <img
              src="/logo-about.png"
              width="600"
              height="598"
              alt={t.logoAlt}
              loading="lazy"
              decoding="async"
            />
          </Reveal>
          <div>
            <Reveal as="span" className="eyebrow">
              {t.logoEyebrow}
            </Reveal>
            <SplitText as="h2" className="h2" text={t.logoTitle} />
            <ul className="lm" style={{ marginTop: 30 }}>
              {t.logoMeaning.map(([title, desc], i) => (
                <Reveal as="li" key={title} delay={i * 0.1}>
                  <i />
                  <div>
                    <b>{title}</b>
                    <span style={{ color: 'var(--mut)' }}>{desc}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title={t.ctaTitle} />
    </>
  )
}
