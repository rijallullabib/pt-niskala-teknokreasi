import { useState } from 'react'
import Seo from '../components/Seo'
import Icon from '../components/Icon'
import SplitText from '../components/SplitText'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'

const NAMES = [
  ['Niskala', 'Pondasi', 'Suci, jernih, dan berpijak pada nilai luhur. Teknologi yang dibangun dengan integritas.'],
  ['Jagaddhita', 'Tujuan', 'Kesejahteraan bagi semesta. Setiap solusi diarahkan untuk manfaat bersama.'],
  ['Teknokreasi', 'Cara', 'Teknologi bertemu kreativitas. Inovasi yang relevan, praktis, dan berdampak.'],
]

const MISI = [
  'Menghadirkan pelatihan digital yang praktis, relevan, dan terukur.',
  'Menyediakan perangkat keras berkualitas dengan layanan instalasi dan purna-jual.',
  'Mengembangkan solusi digital yang menyederhanakan proses kerja organisasi.',
  'Menumbuhkan talenta lokal yang siap bersaing di era teknologi.',
  'Menjunjung integritas, kolaborasi, dan keberlanjutan dalam setiap kerja sama.',
]

const VALUES = [
  ['shield', 'Integritas', 'Jujur, transparan, dan bertanggung jawab pada setiap komitmen.'],
  ['bulb', 'Inovasi', 'Selalu mencari cara baru yang lebih baik dan efisien.'],
  ['users', 'Kolaborasi', 'Bertumbuh bersama klien dan mitra sebagai satu tim.'],
  ['leaf', 'Keberlanjutan', 'Solusi yang bertahan lama dan memberi dampak jangka panjang.'],
]

const LOGO_MEANING = [
  ['Huruf N', 'Inisial Niskala, kokoh sebagai fondasi dan identitas.'],
  ['Daun emas', 'Pertumbuhan dan kehidupan, simbol ilmu yang terus tumbuh.'],
  ['Motif awan', 'Warisan budaya Nusantara yang menjadi akar inovasi.'],
  ['Orbit & piksel', 'Perputaran inovasi tanpa henti dan semangat digital.'],
]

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
  return (
    <>
      <Seo
        title="Tentang Kami"
        description="Niskala Jagaddhita Teknokreasi lahir dari keyakinan bahwa kemajuan teknologi paling bermakna ketika tumbuh dari jati diri dan memberi manfaat bagi banyak orang."
      />

      <PageHero
        className="about-hero"
        eyebrow="Tentang Kami"
        title="Mitra *inovasi* yang berakar pada *budaya*"
        desc="Niskala Jagaddhita Teknokreasi lahir dari keyakinan bahwa kemajuan teknologi paling bermakna ketika tumbuh dari jati diri dan memberi manfaat bagi banyak orang."
        particles={false}
      />

      <section className="sec cream batik">
        <div className="container">
          <div className="head">
            <Reveal as="span" className="eyebrow">
              Makna Nama
            </Reveal>
            <SplitText as="h2" className="h2" text="Tiga kata, satu *tujuan*" />
            <Reveal as="p" className="lead" delay={0.3}>
              Sentuh atau arahkan kursor pada kartu untuk melihat maknanya.
            </Reveal>
          </div>
          <div className="flips">
            {NAMES.map((item, i) => (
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
              Visi &amp; Misi
            </Reveal>
            <SplitText as="h2" className="h2" text="Membangun *kejayaan* lewat inovasi" />
            <Reveal as="p" className="lead" delay={0.3}>
              Visi kami: menjadi mitra terpercaya dalam mewujudkan Indonesia yang berdaya secara
              digital.
            </Reveal>
          </div>
          <ul className="mis">
            {MISI.map((m, i) => (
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
              Nilai Kami
            </Reveal>
            <SplitText as="h2" className="h2" text="Prinsip yang kami *pegang*" />
          </div>
          <Reveal className="vals">
            {VALUES.map(([icon, title, desc]) => (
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
              alt="Logo resmi PT Niskala Jagaddhita Teknokreasi"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
          <div>
            <Reveal as="span" className="eyebrow">
              Makna Logo
            </Reveal>
            <SplitText as="h2" className="h2" text="Setiap *elemen* punya cerita" />
            <ul className="lm" style={{ marginTop: 30 }}>
              {LOGO_MEANING.map(([title, desc], i) => (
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

      <CtaBand title="Mari berkolaborasi membangun masa depan digital." button="Hubungi Kami" />
    </>
  )
}
