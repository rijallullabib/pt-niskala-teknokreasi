import { useEffect, useRef } from 'react'

export default function MagneticButton({ as: Tag = 'a', className = '', children, ...rest }) {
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
    el.style.transform = `translate(${(p.x - r.left - r.width / 2) * 0.18}px,${
      (p.y - r.top - r.height / 2) * 0.28
    }px)`
  }

  const onPointerMove = (e) => {
    // Efek magnet hanya untuk mouse; sentuhan dibiarkan agar tidak "lengket" saat scroll.
    if (e.pointerType !== 'mouse') return
    point.current = { x: e.clientX, y: e.clientY }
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
      className={`mag ${className}`.trim()}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerCancel={onPointerLeave}
      {...rest}
    >
      {children}
    </Tag>
  )
}
