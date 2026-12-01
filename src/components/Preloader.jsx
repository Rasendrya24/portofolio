import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function Preloader({ onComplete }) {
  const reducedMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(() => !reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      onComplete?.()
      return undefined
    }

    let current = 0
    let hideTimeout = null
    const interval = setInterval(() => {
      const increment = current < 65 ? 9 : current < 90 ? 5 : 4
      current = Math.min(100, current + increment)
      setProgress(current)

      if (current >= 100) {
        clearInterval(interval)
        hideTimeout = setTimeout(() => {
          setVisible(false)
          onComplete?.()
        }, 240)
      }
    }, 34)

    return () => {
      clearInterval(interval)
      if (hideTimeout) clearTimeout(hideTimeout)
    }
  }, [reducedMotion, onComplete])

  return (
    <AnimatePresence>
      {visible && !reducedMotion && (
        <motion.div
          aria-label="Loading portfolio"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[#070709] px-6 py-8 md:px-12 md:py-10"
        >
          <div className="flex items-center justify-between border-b border-[#f2f0ea]/12 pb-4 font-mono text-xs tracking-[0.22em] text-[#9b9991] uppercase">
            <span>RASENDRYA // PORTFOLIO</span>
            <span>INIT_SEQUENCE</span>
          </div>

          <div className="my-auto flex flex-col gap-5">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs tracking-[0.25em] text-[#c8ff2e] uppercase"
              >
                [ LOADING EDITORIAL SYSTEM ]
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl font-extrabold tracking-tight text-[#f2f0ea] uppercase sm:text-6xl md:text-7xl"
              >
                Rasendrya Fawwaz
              </motion.h2>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-end justify-between">
              <span className="font-mono text-xs tracking-widest text-[#9b9991] uppercase">
                Calibrating Motion &amp; Grid
              </span>
              <span className="font-display text-4xl font-bold tabular-nums text-[#f2f0ea] md:text-6xl">
                {String(progress).padStart(2, '0')}
                <span className="text-[#c8ff2e]">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full bg-[#f2f0ea]/12">
              <div
                className="h-full bg-[#c8ff2e] transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
