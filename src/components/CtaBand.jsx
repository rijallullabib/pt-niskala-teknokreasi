import { Link } from 'react-router-dom'
import SplitText from './SplitText'
import MagneticButton from './MagneticButton'
import Icon from './Icon'

export default function CtaBand({ title, button = 'Konsultasi Sekarang' }) {
  return (
    <section className="band">
      <div className="container">
        <SplitText as="h2" text={title} />
        <MagneticButton as={Link} to="/kontak" className="btn">
          {button} <Icon name="arrow" />
        </MagneticButton>
      </div>
    </section>
  )
}
