import { useEffect, useRef } from 'react'

/**
 * Jaringan partikel emas di atas <canvas>. Titik menjauh dari kursor dan
 * terhubung ke kursor. Berhenti saat tab tidak aktif / canvas di luar viewport.
 */
export default function ParticlesCanvas({ className = 'hc' }) {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = cv.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: -9999, y: -9999 }
    let w = 0
    let h = 0
    let points = []
    let raf = 0
    let onScreen = true

    const resize = () => {
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = w * dpr
      cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(60, Math.floor(w / 20))
      points = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.6,
      }))
    }

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(cv)

    const vio = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting
      },
      { threshold: 0 }
    )
    vio.observe(cv)

    window.addEventListener('pointermove', onMove, { passive: true })

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!onScreen || document.hidden) return

      ctx.clearRect(0, 0, w, h)
      const rect = cv.getBoundingClientRect()
      const mx = mouse.x - rect.left
      const my = mouse.y - rect.top

      ctx.fillStyle = 'rgba(242,207,114,.8)'
      for (const p of points) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        const dx = p.x - mx
        const dy = p.y - my
        const d2 = dx * dx + dy * dy
        if (d2 < 16900 && d2 > 0) {
          const d = Math.sqrt(d2)
          p.x += (dx / d) * 1.4
          p.y += (dy / d) * 1.4
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, 6.283)
        ctx.fill()
      }

      ctx.lineWidth = 1
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i]
          const b = points[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < 15625) {
            const d = Math.sqrt(d2)
            ctx.strokeStyle = `rgba(242,207,114,${0.2 * (1 - d / 125)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const a of points) {
        const dx = a.x - mx
        const dy = a.y - my
        const d2 = dx * dx + dy * dy
        if (d2 < 28900) {
          const d = Math.sqrt(d2)
          ctx.strokeStyle = `rgba(255,255,255,${0.35 * (1 - d / 170)})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(mx, my)
          ctx.stroke()
        }
      }
    }

    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      vio.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
