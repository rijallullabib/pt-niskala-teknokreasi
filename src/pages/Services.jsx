import Seo from '../components/Seo'
import Icon from '../components/Icon'
import SplitText from '../components/SplitText'
import Reveal from '../components/Reveal'
import TiltCard from '../components/TiltCard'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import { SERVICES, TIMELINE, FAQ } from '../data/services'

export default function Services() {
  return (
    <>
      <Seo
        title="Layanan"
        description="Enam layanan inti Niskala Jagaddhita Teknokreasi: konsultasi transformasi digital, aplikasi & website, pelatihan, hardware, jaringan & server, serta pemeliharaan."
      />

      <PageHero
        className="services-hero"
        eyebrow="Layanan Kami"
        title="Solusi digital *menyeluruh* untuk organisasi Anda"
        desc="Enam layanan inti yang saling melengkapi, dapat diambil satu per satu atau sebagai paket terpadu."
        particles={false}
      />

      <section className="sec dark2">
        <div className="container">
          <div className="bento">
            {SERVICES.map((s, i) => (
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
              Alur Kolaborasi
            </Reveal>
            <SplitText as="h2" className="h2" text="Dari *ide* hingga dampak" />
          </div>
          <div className="tl">
            {TIMELINE.map(([title, desc], i) => (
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
              FAQ
            </Reveal>
            <SplitText as="h2" className="h2" text="Pertanyaan yang *sering* diajukan" />
          </div>
          <Reveal className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand title="Ceritakan kebutuhan Anda, kami siapkan solusinya." />
    </>
  )
}
