import { Link } from 'react-router-dom'
import SplitText from './SplitText'
import MagneticButton from './MagneticButton'
import Icon from './Icon'
import { useLang } from '../i18n/LanguageProvider'

export default function CtaBand({ title, button }) {
  const { ui } = useLang()

  return (
    <section className="band">
      <div className="container">
        <SplitText as="h2" text={title} />
        <MagneticButton as={Link} to="/kontak" className="btn">
          {button || ui.consultNow} <Icon name="arrow" />
        </MagneticButton>
      </div>
    </section>
  )
}
