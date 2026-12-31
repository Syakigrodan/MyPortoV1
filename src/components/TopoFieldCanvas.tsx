import { useEffect, useRef } from 'react'

export function TopoFieldCanvas({ theme }: { theme: 'ink' | 'paper' }) {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const c = ref.current
    const x = c?.getContext('2d')
    if (!c || !x) return
    const host = c.parentElement ?? c
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rgb = theme === 'ink' ? '0,229,255' : '14,116,144'
    let W = 0, H = 0, raf = 0
    let P: { x: number; y: number; a: number; b: number }[] = []
    let S: { x: number; y: number; r: number }[] = []
    const m = { x: -999, y: -999 }

    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2)
      W = c.clientWidth
      H = c.clientHeight
      c.width = W * d
      c.height = H * d
      x.setTransform(d, 0, 0, d, 0, 0)
      P = Array.from({ length: Math.min(110, Math.floor((W * H) / 11000)) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        a: (Math.random() - 0.5) * 0.4, b: (Math.random() - 0.5) * 0.4,
      }))
    }
    const line = (a: number, b: number, e: number, f: number, al: number) => {
      x.strokeStyle = `rgba(${rgb},${al})`
      x.beginPath()
      x.moveTo(a, b)
      x.lineTo(e, f)
      x.stroke()
    }
    const draw = () => {
      x.clearRect(0, 0, W, H)
      S = S.filter((s) => (s.r += 7) < 420)
      for (const s of S) {
        x.strokeStyle = `rgba(${rgb},${0.5 * (1 - s.r / 420)})`
        x.beginPath()
        x.arc(s.x, s.y, s.r, 0, 7)
        x.stroke()
      }
      // gelombang klik hanya menyalakan node, tidak mendorongnya
      const lit = P.map((p) => {
        if (!still) {
          p.x = (p.x + p.a + W) % W
          p.y = (p.y + p.b + H) % H
        }
        const near = Math.max(0, 1 - Math.hypot(p.x - m.x, p.y - m.y) / 180)
        const wave = S.some((s) => Math.abs(Math.hypot(p.x - s.x, p.y - s.y) - s.r) < 30) ? 1 : 0
        return Math.max(near, wave)
      })
      P.forEach((p, i) => {
        const k = lit[i]
        for (let j = i + 1; j < P.length; j++) {
          const q = P[j]
          const d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < 120) line(p.x, p.y, q.x, q.y, (1 - d / 120) * (0.18 + Math.max(k, lit[j]) * 0.7))
        }
        if (Math.hypot(p.x - m.x, p.y - m.y) < 180) line(p.x, p.y, m.x, m.y, k * 0.6)
        x.fillStyle = `rgba(${rgb},${0.35 + k * 0.65})`
        x.beginPath()
        x.arc(p.x, p.y, 1.6 + k * 2, 0, 7)
        x.fill()
      })
      raf = requestAnimationFrame(draw)
    }

    const at = (e: PointerEvent) => {
      const r = c.getBoundingClientRect()
      m.x = e.clientX - r.left
      m.y = e.clientY - r.top
    }
    const down = (e: PointerEvent) => {
      at(e)
      S.push({ x: m.x, y: m.y, r: 0 })
    }
    const off = () => { m.x = m.y = -999 }
    const up = (e: PointerEvent) => { if (e.pointerType !== 'mouse') off() }
    const events = { pointermove: at, pointerdown: down, pointerup: up, pointerleave: off, pointercancel: off }
    Object.entries(events).forEach(([n, f]) => host.addEventListener(n, f as EventListener))
    window.addEventListener('resize', size)
    size()
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', size)
      Object.entries(events).forEach(([n, f]) => host.removeEventListener(n, f as EventListener))
    }
  }, [theme])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
}
