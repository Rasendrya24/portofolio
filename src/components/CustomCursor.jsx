import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function CustomCursor() {
  const reducedMotion = useReducedMotion()
  const [finePointer, setFinePointer] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(pointer: fine)').matches
  })
  const [label, setLabel] = useState('')
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)

  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const targetPos = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })

  const enabled = finePointer && !reducedMotion

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mq = window.matchMedia('(pointer: fine)')
    const onChange = (e) => setFinePointer(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    document.body.classList.add('has-custom-cursor')

    let rafId = null
    let visible = false

    const handleMove = (e) => {
      targetPos.current = { x: e.clientX, y: e.clientY }
      if (!visible) {
        ringPos.current = { x: e.clientX, y: e.clientY }
        visible = true
      }

      if (dotRef.current) {
        dotRef.current.style.opacity = '1'
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '1'
      }

      const target = e.target instanceof Element ? e.target : null
      const cursorTarget = target?.closest('[data-cursor], a, button, [role="button"]')
      if (cursorTarget) {
        setHovering(true)
        const customText = cursorTarget.getAttribute('data-cursor') || ''
        setLabel(customText)
      } else {
        setHovering(false)
        setLabel('')
      }
    }

    const handleLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0'
      if (ringRef.current) ringRef.current.style.opacity = '0'
    }

    const handleDown = () => setPressed(true)
    const handleUp = () => setPressed(false)

    const animateRing = () => {
      ringPos.current.x += (targetPos.current.x - ringPos.current.x) * 0.16
      ringPos.current.y += (targetPos.current.y - ringPos.current.y) * 0.16

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(animateRing)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    window.addEventListener('pointerdown', handleDown)
    window.addEventListener('pointerup', handleUp)
    rafId = requestAnimationFrame(animateRing)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9996] h-2 w-2 bg-[#c8ff2e] opacity-0 transition-opacity duration-200"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9995] flex items-center justify-center border border-[#f2f0ea]/65 opacity-0 transition-[width,height,border-color,background-color] duration-200"
        style={{
          width: label ? '76px' : hovering ? '44px' : '30px',
          height: label ? '30px' : hovering ? '44px' : '30px',
          borderColor: hovering ? '#c8ff2e' : 'rgba(242, 240, 234, 0.55)',
          backgroundColor: label
            ? 'rgba(200, 255, 46, 0.94)'
            : pressed
              ? 'rgba(200, 255, 46, 0.14)'
              : 'transparent',
          transformOrigin: 'center',
        }}
      >
        {label && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#070709] uppercase">
            {label}
          </span>
        )}
      </div>
    </>
  )
}
