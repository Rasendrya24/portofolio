import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Interactive 3D-projected kinetic geometric monolith + customizable profile area.
 * Renders a mouse-reactive wireframe polyhedron & Swiss editorial frame when no
 * photograph is provided, or displays a provided profileImage cleanly.
 */
export default function AbstractMonolith({
  profileImage,
  fullName,
  monogram = 'RFBW',
  coordinates = '6.2088° S, 106.8456° E',
}) {
  const canvasRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (profileImage) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')

    let width = 0
    let height = 0
    let rafId = null
    let angleX = 0.45
    let angleY = 0.65

    // 3D Octahedron + outer architectural cube vertices
    const octVertices = [
      [0, 1.35, 0],
      [0, -1.35, 0],
      [1.15, 0, 0],
      [-1.15, 0, 0],
      [0, 0, 1.15],
      [0, 0, -1.15],
    ]
    const octEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ]

    const cubeVertices = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ]
    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ]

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
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2
      pointerRef.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const project = ([vx, vy, vz], rx, ry, scale) => {
      // Rotate Y
      const cosY = Math.cos(ry)
      const sinY = Math.sin(ry)
      const x1 = vx * cosY - vz * sinY
      const z1 = vx * sinY + vz * cosY
      // Rotate X
      const cosX = Math.cos(rx)
      const sinX = Math.sin(rx)
      const y2 = vy * cosX - z1 * sinX
      const z2 = vy * sinX + z1 * cosX

      const fov = 4.2
      const perspective = fov / (fov + z2)
      return {
        x: width / 2 + x1 * scale * perspective,
        y: height / 2 + y2 * scale * perspective,
        z: z2,
      }
    }

    const drawShape = (vertices, edges, rx, ry, scale, strokeStyle, lineWidth) => {
      const projected = vertices.map((v) => project(v, rx, ry, scale))
      ctx.strokeStyle = strokeStyle
      ctx.lineWidth = lineWidth
      ctx.beginPath()
      for (const [a, b] of edges) {
        ctx.moveTo(projected[a].x, projected[a].y)
        ctx.lineTo(projected[b].x, projected[b].y)
      }
      ctx.stroke()
      return projected
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      const scale = Math.min(width, height) * 0.25

      if (!reducedMotion) {
        angleY += 0.0065 + pointerRef.current.x * 0.008
        angleX += 0.0032 + pointerRef.current.y * 0.006
      }

      // Background calibration rings
      ctx.strokeStyle = 'rgba(242, 240, 234, 0.08)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(width / 2, height / 2, scale * 1.45, 0, Math.PI * 2)
      ctx.stroke()

      ctx.setLineDash([4, 6])
      ctx.strokeStyle = 'rgba(200, 255, 46, 0.22)'
      ctx.beginPath()
      ctx.arc(width / 2, height / 2, scale * 1.18, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])

      // Outer wireframe cube
      drawShape(
        cubeVertices,
        cubeEdges,
        angleX * 0.7,
        -angleY * 0.65,
        scale * 0.92,
        'rgba(59, 130, 246, 0.42)',
        1
      )

      // Inner kinetic octahedron
      const innerPts = drawShape(
        octVertices,
        octEdges,
        angleX,
        angleY,
        scale * 1.05,
        'rgba(200, 255, 46, 0.88)',
        1.5
      )

      // Vertex nodes
      for (const pt of innerPts) {
        ctx.fillStyle = '#c8ff2e'
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, 2.4, 0, Math.PI * 2)
        ctx.fill()
      }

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
  }, [profileImage, reducedMotion])

  return (
    <div
      data-cursor="OBJECT"
      className="group relative aspect-[4/5] w-full max-w-[420px] border border-[#f2f0ea]/18 bg-[#0b0c10] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
    >
      {/* Top editorial plate header */}
      <div className="mb-3 flex items-center justify-between border-b border-[#f2f0ea]/12 pb-2.5 font-mono text-[10px] tracking-[0.2em] text-[#9b9991] uppercase">
        <span>FIG. 01 // {profileImage ? 'PORTRAIT' : 'KINETIC MONOLITH'}</span>
        <span className="text-[#c8ff2e]">{monogram}</span>
      </div>

      {/* Main Graphic or Custom Profile Photo Area */}
      <div className="relative h-[calc(100%-4.4rem)] w-full overflow-hidden border border-[#f2f0ea]/12 bg-[#070709]">
        {/* Architectural grid lines inside frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(242,240,234,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,240,234,0.06) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {profileImage ? (
          <img
            src={profileImage}
            alt={fullName}
            className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />
        ) : (
          <>
            <canvas ref={canvasRef} className="h-full w-full" aria-label="Interactive 3D wireframe sculpture" />
            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#9b9991] uppercase">
                  Identity Matrix
                </p>
                <p className="font-display text-lg font-bold tracking-tight text-[#f2f0ea] uppercase">
                  {monogram} — 01
                </p>
              </div>
              <span className="border border-[#c8ff2e]/40 bg-[#c8ff2e]/10 px-2 py-0.5 font-mono text-[10px] text-[#c8ff2e]">
                3D WIREFRAME
              </span>
            </div>
          </>
        )}

        {/* Corner calibration marks */}
        <span className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t border-l border-[#c8ff2e]" />
        <span className="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t border-r border-[#c8ff2e]" />
        <span className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-[#c8ff2e]" />
        <span className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r border-b border-[#c8ff2e]" />
      </div>

      {/* Bottom telemetry bar */}
      <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#9b9991] uppercase">
        <span>{coordinates}</span>
        <span>{profileImage ? 'RAW // PHOTO' : 'INTERACTIVE // CURSOR'}</span>
      </div>
    </div>
  )
}
