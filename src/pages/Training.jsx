import { useMemo, useState } from 'react'
import Seo from '../components/Seo'
import Icon from '../components/Icon'
import SplitText from '../components/SplitText'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import { TRAINING, TRAINING_FORMATS } from '../data/training'
import { wa } from '../data/site'

const TABS = ['Semua', 'Dasar', 'Profesional', 'Korporat']

export default function Training() {
  const [filter, setFilter] = useState('Semua')

  const items = useMemo(
    () => TRAINING.filter((t) => filter === 'Semua' || t.category === filter),
    [filter]
  )

  return (
    <>
      <Seo
        title="Pelatihan"
        description="Program pelatihan digital dari tingkat dasar hingga profesional, termasuk pembuatan kurikulum khusus untuk instansi dan perusahaan."
      />

      <PageHero
        className="training-hero"
        eyebrow="Pelatihan"
        title="Tingkatkan *kompetensi* digital tim Anda"
        desc="Program pelatihan dari tingkat dasar hingga profesional, termasuk pembuatan kurikulum khusus untuk instansi dan perusahaan."
        particles={false}
      />

      <section className="sec cream">
        <div className="container">
          <div className="tabs rv in">
            {TABS.map((tab) => (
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
          <div className="tgrid" key={filter}>
            {items.map((t, i) => (
              <article className="tc" key={t.title} style={{ '--d': `${i * 0.06}s` }}>
                <div className="top">
                  <span className="ico">
                    <Icon name={t.icon} />
                  </span>
                  <span className="tag">{t.category}</span>
                </div>
                <h3>{t.title}</h3>
                <p>{t.summary}</p>
                <div className="meta">
                  <span>
                    <Icon name="clock" />
                    {t.duration}
                  </span>
                  <span>
                    <Icon name="users" />
                    {t.format}
                  </span>
                </div>
                <details>
                  <summary>Lihat materi</summary>
                  <ul>
                    {t.modules.map((m) => (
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
                  href={wa('Halo, saya tertarik dengan pelatihan: ' + t.title)}
                >
                  Tanya program ini <Icon name="arrow" />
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
              Format Pelatihan
            </Reveal>
            <SplitText as="h2" className="h2" text="Belajar *sesuai* cara Anda" />
          </div>
          <div className="fmt">
            {TRAINING_FORMATS.map(([icon, title, desc], i) => (
              <Reveal key={title} delay={i * 0.1}>
                <Icon name={icon} />
                <h4>{title}</h4>
                <p>{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Butuh kurikulum khusus? Kami rancang bersama Anda." button="Rancang Pelatihan" />
    </>
  )
}
