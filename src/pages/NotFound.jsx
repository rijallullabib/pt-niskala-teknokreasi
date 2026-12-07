import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Icon from '../components/Icon'
import SplitText from '../components/SplitText'
import Reveal from '../components/Reveal'
import ParticlesCanvas from '../components/ParticlesCanvas'
import MagneticButton from '../components/MagneticButton'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Halaman Tidak Ditemukan"
        description="Halaman yang Anda cari tidak tersedia."
        noindex
      />
      <section className="phero dark glowb" style={{ minHeight: '80vh', display: 'grid', alignItems: 'center' }}>
        <ParticlesCanvas />
        <div className="container">
          <div>
            <Reveal as="span" className="chip">
              404
            </Reveal>
            <SplitText as="h1" className="h1" text="Halaman ini *tidak* ditemukan" />
            <Reveal as="p" className="lead" delay={0.4}>
              Tautan mungkin sudah berubah. Mari kembali menjelajahi layanan kami.
            </Reveal>
            <Reveal className="cta" delay={0.6}>
              <MagneticButton as={Link} to="/" className="btn">
                Kembali ke Beranda <Icon name="arrow" />
              </MagneticButton>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
