import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { reduced } from '../hooks/useInView'

/** Glow emas yang mengikuti kursor + parallax elemen [data-px]. */
export default function CursorGlow() {
  const ref = useRef(null)
  const pxEls = useRef([])
  const { pathname } = useLocation()

  // Kumpulkan elemen parallax sekali per halaman (bukan tiap frame).
  useEffect(() => {
    let alive = true
    const collect = () => {
      if (alive) pxEls.current = Array.from(document.querySelectorAll('[data-px]'))
    }
    const early = setTimeout(collect, 700)
    const late = setTimeout(collect, 1600)
    return () => {
      alive = false
      clearTimeout(early)
      clearTimeout(late)
    }
  }, [pathname])

  useEffect(() => {
    if (reduced()) return
    const el = ref.current
    if (!el) return

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let gx = mx
    let gy = my
    let raf = 0

    el.style.transform = `translate(${gx - 210}px,${gy - 210}px)`

    const render = () => {
      gx += (mx - gx) * 0.12
      gy += (my - gy) * 0.12
      el.style.transform = `translate(${gx - 210}px,${gy - 210}px)`

      const nx = mx / window.innerWidth - 0.5
      const ny = my / window.innerHeight - 0.5
      for (const node of pxEls.current) {
        const k = Number(node.dataset.px)
        node.style.translate = `${-nx * k}px ${-ny * k}px`
      }

      // Berhenti saat sudah mendekati target, jadi tidak ada loop tanpa henti.
      if (Math.abs(mx - gx) < 0.4 && Math.abs(my - gy) < 0.4) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(render)
    }

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (!raf) raf = requestAnimationFrame(render)
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <div className="glow" ref={ref} aria-hidden="true" />
}
