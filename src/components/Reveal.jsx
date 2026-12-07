import { useRef } from 'react'
import { useInView } from '../hooks/useInView'

export default function Reveal({
  children,
  as: Tag = 'div',
  dir = '',
  delay = 0,
  className = '',
  style,
  ...rest
}) {
  const ref = useRef(null)
  const inView = useInView(ref)

  return (
    <Tag
      ref={ref}
      className={`rv ${dir} ${inView ? 'in' : ''} ${className}`.replace(/\s+/g, ' ').trim()}
      style={{ '--d': `${delay}s`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
