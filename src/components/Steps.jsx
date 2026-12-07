import { useRef } from 'react'
import { useInView } from '../hooks/useInView'

export default function Steps({ items }) {
  const ref = useRef(null)
  const inView = useInView(ref)

  return (
    <div ref={ref} className={`steps rv ${inView ? 'in' : ''}`}>
      {items.map(([num, title, desc]) => (
        <div className="step" key={num + title}>
          <i>{num}</i>
          <h4>{title}</h4>
          <p>{desc}</p>
        </div>
      ))}
    </div>
  )
}
