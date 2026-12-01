import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * React Bits inspired AnimatedContent wrapper.
 * Smooth viewport-triggered reveal respecting reduced-motion preferences.
 */
export default function AnimatedContent({
  children,
  className = '',
  distance = 28,
  direction = 'vertical',
  delay = 0,
  duration = 0.65,
}) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  const initial =
    direction === 'horizontal'
      ? { opacity: 0, x: distance }
      : { opacity: 0, y: distance }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
