import { useRef, useState } from 'react'

/**
 * React Bits inspired SpotlightCard component.
 * Sharp editorial container with pointer-reactive radial illumination.
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(200, 255, 46, 0.14)',
  onClick,
  as: Tag = 'div',
  ...props
}) {
  const cardRef = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <Tag
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      onClick={onClick}
      className={`relative overflow-hidden border border-[#f2f0ea]/12 bg-[#0c0d11]/90 transition-colors duration-300 hover:border-[#f2f0ea]/28 ${className}`}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  )
}
