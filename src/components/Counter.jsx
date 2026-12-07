import { useEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/useInView'
import { reduced } from '../hooks/useInView'

export default function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { threshold: 0.4 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduced()) {
      setValue(to)
      return
    }
    let raf = 0
    let start = null
    const step = (t) => {
      start ??= t
      const p = Math.min((t - start) / 1600, 1)
      setValue(Math.round(to * (1 - Math.pow(1 - p, 4))))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])

  return (
    <b ref={ref}>
      {value}
      {suffix}
    </b>
  )
}
