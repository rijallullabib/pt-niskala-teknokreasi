import ParticlesCanvas from './ParticlesCanvas'
import SplitText from './SplitText'
import Reveal from './Reveal'

export default function PageHero({
  eyebrow,
  title,
  desc,
  className = '',
  side = null,
  action = null,
  particles = true,
}) {
  return (
    <section className={`phero dark ${className}`}>
      {particles ? <ParticlesCanvas /> : null}
      <div className="container">
        <div>
          <Reveal as="span" className="chip">
            {eyebrow}
          </Reveal>
          <SplitText as="h1" className="h1" text={title} />
          <Reveal as="p" className="lead" delay={0.45}>
            {desc}
          </Reveal>
          {action ? (
            <Reveal className="phero-action" delay={0.6}>
              {action}
            </Reveal>
          ) : null}
        </div>
        {side}
      </div>
    </section>
  )
}
