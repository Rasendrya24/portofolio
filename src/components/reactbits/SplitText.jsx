import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * React Bits inspired SplitText component using GSAP.
 * Splits text into masked characters or words and animates on mount or scroll.
 */
export default function SplitText({
  text,
  className = '',
  mode = 'chars', // 'chars' | 'words'
  delay = 0,
  stagger = 0.025,
  duration = 0.75,
  ease = 'power4.out',
  triggerOnMount = false,
  enabled = true,
  as: Tag = 'span',
}) {
  const containerRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const el = containerRef.current
    if (!el || reducedMotion) return undefined

    const items = el.querySelectorAll('[data-split-item]')
    if (!items.length) return undefined

    const ctx = gsap.context(() => {
      if (triggerOnMount && !enabled) {
        gsap.set(items, { yPercent: 115, opacity: 0, rotateX: -20 })
        return
      }

      const animVars = {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        duration,
        delay,
        stagger,
        ease,
      }

      gsap.set(items, { yPercent: 115, opacity: 0, rotateX: -20 })

      if (triggerOnMount) {
        gsap.to(items, animVars)
      } else {
        gsap.to(items, {
          ...animVars,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [text, delay, stagger, duration, ease, triggerOnMount, enabled, reducedMotion])

  const words = text.split(' ')

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, wordIdx) => (
        <span
          key={`${word}-${wordIdx}`}
          className="inline-block whitespace-nowrap"
          aria-hidden="true"
        >
          {mode === 'words' ? (
            <span className="split-line-mask">
              <span data-split-item className="inline-block will-change-transform">
                {word}
              </span>
            </span>
          ) : (
            word.split('').map((char, charIdx) => (
              <span key={`${char}-${charIdx}`} className="split-line-mask">
                <span data-split-item className="inline-block will-change-transform">
                  {char}
                </span>
              </span>
            ))
          )}
          {wordIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  )
}
