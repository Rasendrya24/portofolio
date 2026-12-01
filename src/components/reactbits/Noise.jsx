import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * React Bits inspired Noise overlay.
 * Renders subtle tactile film grain across the editorial canvas.
 */
export default function Noise({ patternAlpha = 14, refreshInterval = 3 }) {
  const canvasRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const size = 192
    canvas.width = size
    canvas.height = size

    const imageData = ctx.createImageData(size, size)
    const data = imageData.data

    const drawNoise = () => {
      for (let i = 0; i < data.length; i += 4) {
        const val = (Math.random() * 255) | 0
        data[i] = val
        data[i + 1] = val
        data[i + 2] = val
        data[i + 3] = patternAlpha
      }
      ctx.putImageData(imageData, 0, 0)
    }

    drawNoise()
    if (reducedMotion) return undefined

    let frame = 0
    let rafId
    const loop = () => {
      frame += 1
      if (frame % refreshInterval === 0) {
        drawNoise()
      }
      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [patternAlpha, refreshInterval, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9000] h-full w-full opacity-60 mix-blend-soft-light"
      style={{ imageRendering: 'pixelated' }}
    />
  )
}
