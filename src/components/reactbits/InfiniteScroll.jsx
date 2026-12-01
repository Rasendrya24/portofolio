import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * React Bits inspired InfiniteScroll marquee strip.
 * Loops editorial badges or skill tokens seamlessly.
 */
export default function InfiniteScroll({
  items = [],
  direction = 'left',
  duration = '32s',
  className = '',
  renderItem,
}) {
  const reducedMotion = useReducedMotion()
  const animClass =
    direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left'

  const content = items.map((item, idx) => (
    <div key={`${item}-${idx}`} className="shrink-0">
      {renderItem ? (
        renderItem(item, idx)
      ) : (
        <span className="inline-flex items-center gap-3 border border-[#f2f0ea]/12 bg-[#0c0d11] px-4 py-2 font-mono text-xs tracking-widest text-[#f2f0ea]/80 uppercase">
          <span className="h-1.5 w-1.5 bg-[#c8ff2e]" />
          {item}
        </span>
      )}
    </div>
  ))

  if (reducedMotion) {
    return (
      <div className={`flex flex-wrap gap-3 ${className}`}>{content}</div>
    )
  }

  return (
    <div
      className={`marquee-pause-on-hover relative overflow-hidden ${className}`}
      style={{ '--marquee-duration': duration }}
    >
      <div className={`flex w-max gap-4 ${animClass}`}>
        <div className="flex shrink-0 items-center gap-4">{content}</div>
        <div className="flex shrink-0 items-center gap-4" aria-hidden="true">
          {content}
        </div>
      </div>
    </div>
  )
}
