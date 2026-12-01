import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GraduationCap, MapPin } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { portfolioData } from '../data/portfolioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export default function Education() {
  const sectionRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-edu-year]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0.25 },
          {
            y: -18,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              end: 'bottom 25%',
              scrub: 0.6,
            },
          }
        )
      })

      gsap.utils.toArray('[data-edu-row]').forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 85%',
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
      id="education"
      ref={sectionRef}
      className="relative border-b border-[#f2f0ea]/12 bg-[#08090c] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="05"
          eyebrow="ACADEMIC FOUNDATION"
          title="Educational"
          accentWord="journey"
          subtitle="Formal computer science foundations paired with self-directed exploration in typography, graphics, and web architecture."
        />

        <div className="divide-y divide-[#f2f0ea]/14 border-y border-[#f2f0ea]/14">
          {portfolioData.education.map((edu, idx) => (
            <article
              key={edu.id}
              data-edu-row
              className="group grid grid-cols-1 gap-8 py-12 transition-colors md:py-16 lg:grid-cols-12 lg:items-center"
            >
              {/* Large Editorial Year Typography */}
              <div className="lg:col-span-5">
                <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-[#c8ff2e] uppercase">
                  <GraduationCap className="h-4 w-4" />
                  <span>RECORD {String(idx + 1).padStart(2, '0')}</span>
                </div>
                <div
                  data-edu-year
                  className="font-display text-5xl leading-none font-extrabold tracking-tighter text-[#f2f0ea]/18 transition-colors duration-500 group-hover:text-[#c8ff2e]/85 sm:text-7xl xl:text-8xl"
                >
                  {edu.yearStart}
                  <span className="font-serif-editorial font-normal italic text-[#c8ff2e]">
                    —
                  </span>
                  {edu.yearEnd}
                </div>
              </div>

              {/* Editorial Degree & Description */}
              <div className="lg:col-span-7">
                <div className="mb-3 flex flex-wrap items-center gap-4 font-mono text-xs tracking-[0.16em] text-[#9b9991] uppercase">
                  <span>{edu.period}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#c8ff2e]" />
                    {edu.location}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#f2f0ea] uppercase sm:text-3xl">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 font-serif-editorial text-2xl italic text-[#c8ff2e]">
                  {edu.institution}
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#f2f0ea]/78 md:text-base">
                  {edu.description}
                </p>

                {edu.highlights?.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-3">
                    {edu.highlights.map((item) => (
                      <li
                        key={item}
                        className="border border-[#f2f0ea]/14 bg-[#0c0d11] px-3 py-1.5 font-mono text-xs text-[#9b9991]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
