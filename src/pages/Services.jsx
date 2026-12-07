import Seo from '../components/Seo'
import Icon from '../components/Icon'
import SplitText from '../components/SplitText'
import Reveal from '../components/Reveal'
import TiltCard from '../components/TiltCard'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import { SERVICES, TIMELINE, FAQ } from '../data/services'
import { useLang } from '../i18n/LanguageProvider'

export default function Services() {
  const { lang, pages } = useLang()
  const t = pages.services
  const services = SERVICES[lang]
  const timeline = TIMELINE[lang]
  const faq = FAQ[lang]

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDesc} />

      <PageHero
        className="services-hero"
        eyebrow={t.eyebrow}
        title={t.title}
        desc={t.desc}
        particles={false}
      />

      <section className="sec dark2">
        <div className="container">
          <div className="bento">
            {services.map((s, i) => (
              <Reveal
                key={s.title}
                className={s.size === 's6' ? '' : s.size}
                delay={i * 0.08}
                style={s.size === 's6' ? { gridColumn: '1/-1' } : undefined}
              >
                <TiltCard as="article" className="bi">
                  <small>0{i + 1}</small>
                  <Icon name={s.icon} />
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec cream">
        <div className="container">
          <div className="head c">
            <Reveal as="span" className="eyebrow">
              {t.flowEyebrow}
            </Reveal>
            <SplitText as="h2" className="h2" text={t.flowTitle} />
          </div>
          <div className="tl">
            {timeline.map(([title, desc], i) => (
              <Reveal dir="l" key={title} delay={i * 0.08}>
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
              {t.faqEyebrow}
            </Reveal>
            <SplitText as="h2" className="h2" text={t.faqTitle} />
          </div>
          <Reveal className="faq">
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand title={t.ctaTitle} />
    </>
  )
}
