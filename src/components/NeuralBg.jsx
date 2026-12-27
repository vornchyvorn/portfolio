import { useEffect, useRef } from 'react'
import { useSettings } from '../context/Settings'

// AI-style background: drifting nodes joined by lines, brighter near the mouse.
export default function NeuralBg() {
  const ref = useRef(null)
  const { theme } = useSettings()

  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rgb = theme === 'dark' ? '77,163,255' : '29,78,216'
    let w, h, raf, nodes = []
    const mouse = { x: -9999, y: -9999 }

    const resize = () => {
      w = c.width = innerWidth * dpr
      h = c.height = innerHeight * dpr
      c.style.width = innerWidth + 'px'
      c.style.height = innerHeight + 'px'
      const n = Math.min(90, Math.floor((innerWidth * innerHeight) / 16000))
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4 * dpr, vy: (Math.random() - 0.5) * 0.4 * dpr,
      }))
      draw()
    }

    function draw() {
      ctx.clearRect(0, 0, w, h)
      const link = 140 * dpr
      for (const a of nodes) {
        if (!reduce) {
          a.x += a.vx; a.y += a.vy
          if (a.x < 0 || a.x > w) a.vx *= -1
          if (a.y < 0 || a.y > h) a.vy *= -1
        }
        ctx.fillStyle = `rgba(${rgb},.85)`
        ctx.beginPath(); ctx.arc(a.x, a.y, 1.8 * dpr, 0, Math.PI * 2); ctx.fill()
      }
      ctx.lineWidth = dpr
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < link) {
            ctx.strokeStyle = `rgba(${rgb},${(1 - d / link) * 0.35})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
        // Connect nodes near the cursor to it
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y)
        if (dm < link * 1.4) {
          ctx.strokeStyle = `rgba(${rgb},${(1 - dm / (link * 1.4)) * 0.7})`
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke()
        }
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onMove = (e) => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr }
    resize()
    addEventListener('resize', resize)
    addEventListener('pointermove', onMove)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', onMove) }
  }, [theme])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 opacity-70" />
}
