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

const PILLARS = [
  {
    to: '/layanan',
    icon: 'spark',
    title: 'Transformasi Digital',
    desc: 'Konsultasi, pengembangan sistem, dan integrasi teknologi untuk menyederhanakan proses kerja organisasi.',
    link: 'Lihat layanan',
  },
  {
    to: '/pelatihan',
    icon: 'cap',
    title: 'Pelatihan & Kurikulum',
    desc: 'Program pelatihan dasar hingga profesional, termasuk pembuatan kurikulum khusus untuk tim Anda.',
    link: 'Lihat program',
  },
  {
    to: '/hardware',
    icon: 'laptop',
    title: 'Penyediaan Hardware',
    desc: 'Komputer, jaringan, server, CCTV, hingga perangkat IoT, lengkap dengan instalasi dan dukungan.',
    link: 'Lihat katalog',
  },
]

const STATS = [
  [3, '', 'Pilar layanan terpadu'],
  [8, '', 'Program pelatihan unggulan'],
  [6, '', 'Kategori perangkat keras'],
  [100, '%', 'Solusi disesuaikan kebutuhan'],
]

export default function Home() {
  return (
    <>
      <Seo
        title="Transformasi Digital, Pelatihan & Hardware di Purwakarta"
        description="PT Niskala Jagaddhita Teknokreasi: mitra transformasi digital, pelatihan, dan penyediaan hardware untuk instansi, sekolah, dan UMKM di Purwakarta, Jawa Barat."
      />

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
              <Icon name="spark" /> Transformasi Digital untuk Daerah
            </Reveal>
            <SplitText
              as="h1"
              className="display"
              text="Bersama *Membangun* *Kejayaan* melalui *Inovasi*"
            />
            <Reveal as="p" className="lead" delay={0.5}>
              PT Niskala Jagaddhita Teknokreasi mendampingi instansi, sekolah, dan pelaku usaha
              melangkah ke era digital lewat pelatihan tepat sasaran dan perangkat andal.
            </Reveal>
            <Reveal className="cta" delay={0.7}>
              <MagneticButton as={Link} to="/layanan" className="btn">
                Jelajahi Layanan <Icon name="arrow" />
              </MagneticButton>
              <MagneticButton as={Link} to="/kontak" className="btn ghost">
                <Icon name="play" /> Konsultasi Gratis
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
              Tiga Pilar Kami
            </Reveal>
            <SplitText as="h2" className="h2" text="Satu mitra untuk *seluruh* perjalanan digital" />
            <Reveal as="p" className="lead" delay={0.3}>
              Dari kesiapan sumber daya manusia hingga perangkat yang menopangnya, kami hadir di
              setiap tahap.
            </Reveal>
          </div>
          <div className="pillars">
            {PILLARS.map((p, i) => (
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
            {STATS.map(([to, suffix, label], i) => (
              <Reveal key={label} className="stat" delay={i * 0.1}>
                <Counter to={to} suffix={suffix} />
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
              Cara Kerja
            </Reveal>
            <SplitText as="h2" className="h2" text="Empat langkah menuju *hasil* nyata" />
          </div>
          <Steps items={STEPS} />
        </div>
      </section>

      <CtaBand title="Siap memulai transformasi digital bersama kami?" />
    </>
  )
}
