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
  HARDWARE_FILTERS,
  HARDWARE_PERKS,
  PROCUREMENT_STEPS,
} from '../data/hardware'
import { wa } from '../data/site'

const HERO_ICONS = [
  ['laptop', 'Komputer'],
  ['server', 'Server'],
  ['shield', 'Keamanan'],
  ['network', 'Jaringan'],
  ['chip', 'IoT'],
  ['proj', 'Proyektor'],
]

export default function Hardware() {
  const [filter, setFilter] = useState('Semua')

  const items = useMemo(
    () => HARDWARE.filter((h) => filter === 'Semua' || h.category === filter),
    [filter]
  )

  return (
    <>
      <Seo
        title="Hardware"
        description="Pengadaan komputer, jaringan, server, keamanan, hingga IoT, dari analisis kebutuhan sampai instalasi siap pakai."
      />

      <PageHero
        className="two hardware-hero"
        eyebrow="Penyediaan Hardware"
        title="Perangkat *andal* untuk ekosistem digital Anda"
        desc="Pengadaan komputer, jaringan, server, keamanan, hingga IoT, dari analisis kebutuhan sampai instalasi siap pakai."
        particles={false}
        action={
          <a className="btn" href="#hardware-catalog">
            Selengkapnya <Icon name="arrow" />
          </a>
        }
        side={
          <Reveal className="hw-tiles" delay={0.3}>
            {HERO_ICONS.map(([icon, label]) => (
              <div className="hw-tile" key={label}>
                <Icon name={icon} />
                <span>{label}</span>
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
                {tab}
              </button>
            ))}
          </div>
          <div className="hw" key={filter}>
            {items.map((h, i) => (
              <article className="hc2" key={h.title} style={{ '--d': `${i * 0.06}s` }}>
                <span className="ico">
                  <Icon name={h.icon} />
                </span>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
                <div className="pills">
                  {h.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a
                  className="lnk"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={wa('Halo, saya ingin meminta penawaran: ' + h.title)}
                >
                  Minta penawaran <Icon name="arrow" />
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
              Mengapa Kami
            </Reveal>
            <SplitText as="h2" className="h2" text="Lebih dari sekadar *jual-beli*" />
          </div>
          <div className="perk">
            {HARDWARE_PERKS.map(([icon, title, desc], i) => (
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
              Alur Pengadaan
            </Reveal>
            <SplitText as="h2" className="h2" text="Pengadaan yang *transparan*" />
          </div>
          <Steps items={PROCUREMENT_STEPS} />
        </div>
      </section>

      <CtaBand title="Minta penawaran perangkat untuk organisasi Anda." button="Minta Penawaran" />
    </>
  )
}
