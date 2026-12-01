import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * React Bits inspired BlurText component.
 * Animates words from blurred & offset to crisp editorial focus.
 */
export default function BlurText({
  text,
  className = '',
  delay = 0.04,
  direction = 'bottom',
  animateOnMount = false,
  as: Tag = 'p',
}) {
  const reducedMotion = useReducedMotion()
  const words = text.split(' ')

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>
  }

  const yOffset = direction === 'top' ? -18 : 18

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block will-change-[transform,filter,opacity]"
          initial={{ opacity: 0, y: yOffset, filter: 'blur(8px)' }}
          animate={animateOnMount ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
          whileInView={!animateOnMount ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.55,
            delay: index * delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  )
}
