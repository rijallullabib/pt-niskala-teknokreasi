import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Icon from '../components/Icon'
import SplitText from '../components/SplitText'
import Reveal from '../components/Reveal'
import ParticlesCanvas from '../components/ParticlesCanvas'
import MagneticButton from '../components/MagneticButton'
import { useLang } from '../i18n/LanguageProvider'

export default function NotFound() {
  const { pages } = useLang()
  const t = pages.notFound

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDesc} noindex />
      <section className="phero dark glowb" style={{ minHeight: '80vh', display: 'grid', alignItems: 'center' }}>
        <ParticlesCanvas />
        <div className="container">
          <div>
            <Reveal as="span" className="chip">
              404
            </Reveal>
            <SplitText as="h1" className="h1" text={t.title} />
            <Reveal as="p" className="lead" delay={0.4}>
              {t.lead}
            </Reveal>
            <Reveal className="cta" delay={0.6}>
              <MagneticButton as={Link} to="/" className="btn">
                {t.back} <Icon name="arrow" />
              </MagneticButton>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
