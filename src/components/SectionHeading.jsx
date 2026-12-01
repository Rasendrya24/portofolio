import SplitText from './reactbits/SplitText'
import AnimatedContent from './reactbits/AnimatedContent'

export default function SectionHeading({
  index,
  eyebrow,
  title,
  accentWord,
  subtitle,
}) {
  return (
    <div className="mb-14 border-b border-[#f2f0ea]/12 pb-8 md:mb-20">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-[0.22em] text-[#9b9991] uppercase">
        <span className="inline-flex items-center gap-2.5 text-[#c8ff2e]">
          <span className="h-1.5 w-1.5 bg-[#c8ff2e]" />
          SECTION {index}
        </span>
        <span>{eyebrow}</span>
      </div>

      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-tight text-[#f2f0ea] uppercase sm:text-6xl lg:text-7xl">
            <SplitText text={title} mode="words" stagger={0.07} />
            {accentWord && (
              <>
                {' '}
                <span className="font-serif-editorial text-[1.12em] font-normal italic tracking-normal text-[#c8ff2e] lowercase">
                  {accentWord}
                </span>
              </>
            )}
          </h2>
        </div>

        {subtitle && (
          <AnimatedContent className="lg:col-span-4" delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-[#9b9991] md:text-base">
              {subtitle}
            </p>
          </AnimatedContent>
        )}
      </div>
    </div>
  )
}
