import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useLenisScroll({ disabled = false, locked = false } = {}) {
  const lenisRef = useRef(null)

  useEffect(() => {
    if (disabled) {
      ScrollTrigger.refresh()
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const rafTick = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(rafTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(rafTick)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [disabled])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (locked) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [locked])

  return lenisRef
}
