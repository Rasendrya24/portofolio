import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown, MapPin } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { portfolioData } from '../data/portfolioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const sectionRef = useRef(null)
  const progressRailRef = useRef(null)
  const [activeId, setActiveId] = useState(portfolioData.experience[0]?.id || null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined
    const ctx = gsap.context(() => {
      if (progressRailRef.current) {
        gsap.fromTo(
          progressRailRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-exp-timeline]',
              start: 'top 70%',
              end: 'bottom 75%',
              scrub: 0.4,
            },
          }
        )
      }

      const cards = gsap.utils.toArray('[data-exp-entry]')
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative border-b border-[#f2f0ea]/12 bg-[#070709] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="02"
          eyebrow="CAREER CHRONOLOGY"
          title="Professional"
          accentWord="trajectory"
          subtitle="A chronological record of engineering leadership, design-system architecture, and kinetic web delivery."
        />

        <div data-exp-timeline className="relative pl-6 md:pl-12">
          {/* Static background rail + Scrubbed GSAP Acid Green progress rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-0 w-[1px] bg-[#f2f0ea]/14 md:left-2"
          />
          <div
            ref={progressRailRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-0 w-[2px] origin-top bg-[#c8ff2e] md:left-2"
            style={{ transform: reducedMotion ? 'scaleY(1)' : 'scaleY(0)' }}
          />

          <div className="space-y-10 md:space-y-14">
            {portfolioData.experience.map((entry, idx) => {
              const isExpanded = activeId === entry.id
              return (
                <article
                  key={entry.id}
                  data-exp-entry
                  onMouseEnter={() => setActiveId(entry.id)}
                  className={`group relative border transition-colors duration-300 ${
                    isExpanded
                      ? 'border-[#c8ff2e]/45 bg-[#0c0d12]'
                      : 'border-[#f2f0ea]/12 bg-[#090a0d] hover:border-[#f2f0ea]/28'
                  }`}
                >
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-8 -left-[29px] h-3 w-3 border transition-colors duration-300 md:-left-[45px] ${
                      isExpanded
                        ? 'border-[#c8ff2e] bg-[#c8ff2e]'
                        : 'border-[#f2f0ea]/40 bg-[#070709]'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setActiveId(isExpanded ? null : entry.id)}
                    aria-expanded={isExpanded}
                    className="w-full p-6 text-left md:p-8"
                  >
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                      {/* Left Chronology Column */}
                      <div className="space-y-2 lg:col-span-4">
                        <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-[#c8ff2e] uppercase">
                          <span>{String(idx + 1).padStart(2, '0')}</span>
                          <span className="h-[1px] w-6 bg-[#c8ff2e]/50" />
                          <span>{entry.period}</span>
                        </div>
                        <p className="font-display text-xl font-bold text-[#f2f0ea] md:text-2xl">
                          {entry.company}
                        </p>
                        <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9b9991]">
                          <MapPin className="h-3.5 w-3.5 text-[#c8ff2e]" />
                          {entry.location}
                        </p>
                      </div>

                      {/* Right Role & Narrative Column */}
                      <div className="lg:col-span-8">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-display text-2xl font-bold tracking-tight text-[#f2f0ea] uppercase sm:text-3xl">
                            {entry.role}
                          </h3>
                          <ChevronDown
                            className={`mt-1 h-5 w-5 shrink-0 text-[#9b9991] transition-transform duration-300 ${
                              isExpanded ? 'rotate-180 text-[#c8ff2e]' : ''
                            }`}
                          />
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[#f2f0ea]/75 md:text-base">
                          {entry.description}
                        </p>

                        {/* Tech Stack Pills */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {entry.stack.map((tech) => (
                            <span
                              key={tech}
                              className="border border-[#f2f0ea]/14 bg-[#070709] px-2.5 py-1 font-mono text-[11px] tracking-wider text-[#9b9991] uppercase transition-colors group-hover:border-[#f2f0ea]/25 group-hover:text-[#f2f0ea]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Smooth Expandable Details */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 gap-8 border-t border-[#f2f0ea]/10 px-6 py-6 md:grid-cols-2 md:px-8 md:py-7">
                        <div>
                          <h4 className="mb-3 font-mono text-xs tracking-[0.2em] text-[#c8ff2e] uppercase">
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2.5 text-sm leading-relaxed text-[#f2f0ea]/80">
                            {entry.responsibilities.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#f2f0ea]/50" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="mb-3 font-mono text-xs tracking-[0.2em] text-[#3b82f6] uppercase">
                            Notable Achievements
                          </h4>
                          <ul className="space-y-2.5 text-sm leading-relaxed text-[#f2f0ea]/80">
                            {entry.achievements.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#c8ff2e]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
