import { useEffect, useRef } from 'react'

export default function TiltCard({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const frame = useRef(0)
  const point = useRef(null)

  const apply = () => {
    frame.current = 0
    const el = ref.current
    const p = point.current
    if (!el || !p) return

    const r = el.getBoundingClientRect()
    if (!r.width || !r.height) return
    const x = (p.x - r.left) / r.width
    const y = (p.y - r.top) / r.height

    el.style.setProperty('--mx', x * 100 + '%')
    el.style.setProperty('--my', y * 100 + '%')
    if (p.mouse) {
      el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${
        (x - 0.5) * 9
      }deg) translateY(-5px)`
    }
  }

  const onPointerMove = (e) => {
    point.current = { x: e.clientX, y: e.clientY, mouse: e.pointerType === 'mouse' }
    if (!frame.current) frame.current = requestAnimationFrame(apply)
  }

  const onPointerLeave = () => {
    if (frame.current) {
      cancelAnimationFrame(frame.current)
      frame.current = 0
    }
    point.current = null
    if (ref.current) ref.current.style.transform = ''
  }

  useEffect(
    () => () => {
      if (frame.current) cancelAnimationFrame(frame.current)
    },
    []
  )

  return (
    <Tag
      ref={ref}
      className={`tilt ${className}`.trim()}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerCancel={onPointerLeave}
      {...rest}
    >
      {children}
    </Tag>
  )
}
