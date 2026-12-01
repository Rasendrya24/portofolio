import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * React Bits inspired Particles field.
 * Lightweight pointer-reactive constellation canvas with subtle depth layering.
 */
export default function Particles({
  particleCount = 65,
  className = '',
  accentColor = '#c8ff2e',
  baseColor = '#f2f0ea',
}) {
  const canvasRef = useRef(null)
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false })
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')

    let width = 0
    let height = 0
    let rafId = null

    const particles = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00028,
      size: Math.random() * 1.6 + 0.6,
      depth: Math.random() * 0.8 + 0.2,
      accent: idx % 7 === 0,
    }))

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointerRef.current = {
        x: (e.clientX - rect.left) / Math.max(rect.width, 1),
        y: (e.clientY - rect.top) / Math.max(rect.height, 1),
        active: true,
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      const pxOffset = (pointerRef.current.x - 0.5) * 28
      const pyOffset = (pointerRef.current.y - 0.5) * 28

      const coords = particles.map((p) => {
        if (!reducedMotion) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0) p.x = 1
          if (p.x > 1) p.x = 0
          if (p.y < 0) p.y = 1
          if (p.y > 1) p.y = 0
        }

        const x = p.x * width + pxOffset * p.depth
        const y = p.y * height + pyOffset * p.depth
        return { ...p, sx: x, sy: y }
      })

      // Subtle hairline links between nearby particles
      for (let i = 0; i < coords.length; i += 1) {
        const a = coords[i]
        for (let j = i + 1; j < coords.length; j += 1) {
          const b = coords[j]
          const dx = a.sx - b.sx
          const dy = a.sy - b.sy
          const dist = Math.hypot(dx, dy)
          if (dist < 115) {
            ctx.strokeStyle = `rgba(242, 240, 234, ${(1 - dist / 115) * 0.08})`
            ctx.lineWidth = 0.7
            ctx.beginPath()
            ctx.moveTo(a.sx, a.sy)
            ctx.lineTo(b.sx, b.sy)
            ctx.stroke()
          }
        }
      }

      for (const p of coords) {
        ctx.fillStyle = p.accent ? accentColor : baseColor
        ctx.globalAlpha = p.accent ? 0.68 : 0.28 + p.depth * 0.25
        ctx.beginPath()
        ctx.arc(p.sx, p.sy, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [particleCount, accentColor, baseColor, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
