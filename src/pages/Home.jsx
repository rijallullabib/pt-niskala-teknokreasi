import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Icon from '../components/Icon'
import SplitText from '../components/SplitText'
import Reveal from '../components/Reveal'
import TiltCard from '../components/TiltCard'
import MagneticButton from '../components/MagneticButton'
import Counter from '../components/Counter'
import Steps from '../components/Steps'
import CtaBand from '../components/CtaBand'
import { STEPS } from '../data/site'
import { useLang } from '../i18n/LanguageProvider'

const STAT_NUMBERS = [
  [3, ''],
  [8, ''],
  [6, ''],
  [100, '%'],
]

export default function Home() {
  const { lang, pages } = useLang()
  const t = pages.home

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDesc} />

      <section className="hero home-hero dark">
        <div className="home-hero-image" aria-hidden="true">
          <img
            src="/purwakarta-twilight.webp"
            srcSet="/purwakarta-twilight-1000.webp 1000w, /purwakarta-twilight.webp 1365w"
            sizes="100vw"
            width="1365"
            height="768"
            alt=""
            decoding="async"
            fetchpriority="high"
          />
        </div>
        <svg className="hero-arcs" viewBox="0 0 800 420" fill="none" aria-hidden="true">
          <path d="M-40 390C150 130 420 -30 840 70" stroke="rgba(242,207,114,.5)" />
          <path d="M10 410C200 180 470 30 850 120" stroke="rgba(242,207,114,.18)" />
        </svg>
        <div className="container hero-content">
          <div className="hero-copy">
            <Reveal as="span" className="chip">
              <Icon name="spark" /> {t.chip}
            </Reveal>
            <SplitText as="h1" className="display" text={t.title} />
            <Reveal as="p" className="lead" delay={0.5}>
              {t.lead}
            </Reveal>
            <Reveal className="cta" delay={0.7}>
              <MagneticButton as={Link} to="/layanan" className="btn">
                {t.ctaServices} <Icon name="arrow" />
              </MagneticButton>
              <MagneticButton as={Link} to="/kontak" className="btn ghost">
                <Icon name="play" /> {t.ctaConsult}
              </MagneticButton>
            </Reveal>
          </div>
        </div>
        <div className="scrollhint" aria-hidden="true">
          <i />
        </div>
      </section>

      <section className="sec cream batik">
        <div className="container">
          <div className="head c">
            <Reveal as="span" className="eyebrow">
              {t.pillarsEyebrow}
            </Reveal>
            <SplitText as="h2" className="h2" text={t.pillarsTitle} />
            <Reveal as="p" className="lead" delay={0.3}>
              {t.pillarsLead}
            </Reveal>
          </div>
          <div className="pillars">
            {t.pillars.map((p, i) => (
              <Reveal key={p.to} delay={i * 0.15}>
                <TiltCard as={Link} to={p.to} className="pillar">
                  <span className="ico">
                    <Icon name={p.icon} />
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <span className="lnk">
                    {p.link} <Icon name="arrow" />
                  </span>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark2">
        <div className="container">
          <div className="stats">
            {t.stats.map((label, i) => (
              <Reveal key={label} className="stat" delay={i * 0.1}>
                <Counter to={STAT_NUMBERS[i][0]} suffix={STAT_NUMBERS[i][1]} />
                <span>{label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="head c">
            <Reveal as="span" className="eyebrow">
              {t.stepsEyebrow}
            </Reveal>
            <SplitText as="h2" className="h2" text={t.stepsTitle} />
          </div>
          <Steps items={STEPS[lang]} />
        </div>
      </section>

      <CtaBand title={t.ctaTitle} />
    </>
  )
}
