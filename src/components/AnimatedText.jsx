import SplitText from './reactbits/SplitText'
import BlurText from './reactbits/BlurText'

export default function AnimatedText({
  text,
  variant = 'split', // 'split' | 'blur'
  className = '',
  as = 'p',
  triggerOnMount = false,
  delay = 0,
}) {
  if (variant === 'blur') {
    return (
      <BlurText
        text={text}
        as={as}
        className={className}
        animateOnMount={triggerOnMount}
        delay={delay || 0.035}
      />
    )
  }

  return (
    <SplitText
      text={text}
      as={as}
      className={className}
      triggerOnMount={triggerOnMount}
      delay={delay}
    />
  )
}
