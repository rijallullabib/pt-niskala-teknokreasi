import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const doc = document.documentElement
      el.style.transform = `scaleX(${
        window.scrollY / (doc.scrollHeight - window.innerHeight || 1)
      })`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <div className="prog" ref={ref} aria-hidden="true" />
}
