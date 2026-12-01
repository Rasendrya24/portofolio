import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * React Bits inspired TrueFocus component.
 * Renders a sequence of terms where one is in razor-sharp focus with animated corner brackets,
 * while inactive terms subtly soften. Supports auto-cycling and hover inspection.
 */
export default function TrueFocus({
  words = [],
  borderColor = '#c8ff2e',
  animationDuration = 0.45,
  pauseBetweenAnimations = 1900,
  className = '',
  onFocusChange,
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isManual, setIsManual] = useState(false)
  const [focusRect, setFocusRect] = useState({ x: 0, y: 0, width: 0, height: 0 })
  const containerRef = useRef(null)
  const itemRefs = useRef([])
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (isManual || reducedMotion || words.length <= 1) return undefined
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length)
    }, pauseBetweenAnimations)
    return () => clearInterval(interval)
  }, [isManual, words.length, pauseBetweenAnimations, reducedMotion])

  useEffect(() => {
    const parent = containerRef.current
    const target = itemRefs.current[currentIndex]
    if (!parent || !target) return

    const parentRect = parent.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()

    setFocusRect({
      x: targetRect.left - parentRect.left,
      y: targetRect.top - parentRect.top,
      width: targetRect.width,
      height: targetRect.height,
    })

    if (onFocusChange) {
      onFocusChange(currentIndex, words[currentIndex])
    }
  }, [currentIndex, words, onFocusChange])

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-wrap items-center gap-x-5 gap-y-3 select-none ${className}`}
      onMouseLeave={() => setIsManual(false)}
    >
      {words.map((word, index) => {
        const isActive = index === currentIndex
        return (
          <button
            key={word}
            type="button"
            ref={(el) => {
              itemRefs.current[index] = el
            }}
            onMouseEnter={() => {
              setIsManual(true)
              setCurrentIndex(index)
            }}
            onFocus={() => {
              setIsManual(true)
              setCurrentIndex(index)
            }}
            onClick={() => {
              setIsManual(true)
              setCurrentIndex(index)
            }}
            className="relative px-2.5 py-1 text-left transition-all duration-300 focus:outline-none"
            style={{
              filter: isActive || reducedMotion ? 'blur(0px)' : 'blur(1.8px)',
              opacity: isActive ? 1 : 0.45,
              color: isActive ? '#f2f0ea' : '#9b9991',
            }}
          >
            {word}
          </button>
        )
      })}

      {focusRect.width > 0 && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0"
          animate={{
            x: focusRect.x,
            y: focusRect.y,
            width: focusRect.width,
            height: focusRect.height,
          }}
          transition={{
            duration: reducedMotion ? 0 : animationDuration,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span
            className="absolute -top-1 -left-1 h-2.5 w-2.5 border-t-2 border-l-2"
            style={{ borderColor }}
          />
          <span
            className="absolute -top-1 -right-1 h-2.5 w-2.5 border-t-2 border-r-2"
            style={{ borderColor }}
          />
          <span
            className="absolute -bottom-1 -left-1 h-2.5 w-2.5 border-b-2 border-l-2"
            style={{ borderColor }}
          />
          <span
            className="absolute -right-1 -bottom-1 h-2.5 w-2.5 border-r-2 border-b-2"
            style={{ borderColor }}
          />
        </motion.div>
      )}
    </div>
  )
}
