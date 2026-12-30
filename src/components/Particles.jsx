import { useEffect, useRef } from 'react'

// Slow dots joined by thin lines. They reach towards the mouse.
export default function Particles() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const root = document.documentElement
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dots = [], frame = 0, visible = true, color = '', mouse = null

    const line = (a, b, reach, strength) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y)
      if (d > reach) return
      ctx.globalAlpha = (1 - d / reach) * strength
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = ctx.strokeStyle = color
      dots.forEach((p, i) => {
        for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 120, 0.3)
        if (mouse) line(p, mouse, 170, 0.5)
        ctx.globalAlpha = p.a
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill()
      })
    }
    const loop = () => {
      dots.forEach((p) => {
        p.x = (p.x + p.vx + w) % w
        p.y = (p.y + p.vy + h) % h
      })
      draw()
      frame = visible && !still ? requestAnimationFrame(loop) : 0
    }
    const resize = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      const nw = canvas.clientWidth, nh = canvas.clientHeight
      if (nw !== w) {
        dots = Array.from({ length: Math.min(80, Math.round((nw * nh) / 17000)) }, () => ({
          x: Math.random() * nw, y: Math.random() * nh,
          vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
          r: 1 + Math.random() * 1.6, a: 0.3 + Math.random() * 0.45,
        }))
      }
      w = nw; h = nh
      canvas.width = w * ratio; canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw()
    }
    const readColor = () => { color = getComputedStyle(root).getPropertyValue('--main').trim(); draw() }
    const move = (e) => {
      if (e.pointerType !== 'mouse' || still) return
      const box = canvas.getBoundingClientRect()
      mouse = { x: e.clientX - box.left, y: e.clientY - box.top }
    }
    const leave = () => { mouse = null }

    readColor(); resize()
    const sizes = new ResizeObserver(resize); sizes.observe(canvas)
    const themes = new MutationObserver(readColor); themes.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    frame = requestAnimationFrame(loop)
    addEventListener('pointermove', move); root.addEventListener('pointerleave', leave)
    return () => {
      visible = false
      cancelAnimationFrame(frame)
      sizes.disconnect(); themes.disconnect();
      removeEventListener('pointermove', move); root.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}
