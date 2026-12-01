import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import Particles from '../components/reactbits/Particles'
import SplitText from '../components/reactbits/SplitText'
import BlurText from '../components/reactbits/BlurText'
import RotatingText from '../components/reactbits/RotatingText'
import Magnet from '../components/reactbits/Magnet'
import AbstractMonolith from '../components/AbstractMonolith'
import { portfolioData } from '../data/portfolioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function Hero({ onNavigate, ready = true }) {
  const sectionRef = useRef(null)
  const monolithRef = useRef(null)
  const scrollLineRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const { identity } = portfolioData

  useEffect(() => {
    if (!ready || reducedMotion) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        monolithRef.current,
        { opacity: 0, y: 36, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.0,
          delay: 0.25,
          ease: 'power3.out',
        }
      )

      if (scrollLineRef.current) {
        gsap.fromTo(
          scrollLineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            duration: 1.4,
            repeat: -1,
            ease: 'power2.inOut',
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [ready, reducedMotion])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="editorial-grid-bg relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-[#f2f0ea]/12 px-6 pt-28 pb-10 md:px-12 md:pt-32"
    >
      {/* Dynamic Particle Background */}
      <Particles particleCount={60} />

      {/* Subtle Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[#c8ff2e]/[0.045] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-[#3b82f6]/[0.06] blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 flex flex-col justify-center">
        {/* Top Metadata / Availability Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#f2f0ea]/12 py-3 font-mono text-xs tracking-[0.18em] text-[#9b9991] uppercase">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              {identity.availabilityOpen && !reducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8ff2e] opacity-75" />
              )}
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                  identity.availabilityOpen ? 'bg-[#c8ff2e]' : 'bg-[#9b9991]'
                }`}
              />
            </span>
            <span className="text-[#f2f0ea]">{identity.availability}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#c8ff2e]" />
            <span>{identity.location}</span>
          </div>
        </div>

        {/* Main Asymmetric Editorial Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase">
              <span className="border border-[#c8ff2e]/40 bg-[#c8ff2e]/10 px-2.5 py-1 text-[#c8ff2e]">
                01 // PERSONAL IDENTITY
              </span>
              <span className="text-[#9b9991]">{identity.title}</span>
            </div>

            {/* Oversized Display Name */}
            <h1 className="font-display text-[clamp(2.65rem,7.2vw,6.8rem)] leading-[0.88] font-extrabold tracking-[-0.03em] text-[#f2f0ea] uppercase">
              <span className="block">
                <SplitText
                  text={`${identity.firstName} ${identity.middleName}`}
                  mode="chars"
                  triggerOnMount
                  enabled={ready}
                  stagger={0.022}
                  delay={0.08}
                />
              </span>
              <span className="mt-1 block font-serif-editorial text-[clamp(2.9rem,7.6vw,7.2rem)] font-normal italic tracking-[-0.01em] text-[#c8ff2e] lowercase sm:mt-2">
                <SplitText
                  text={identity.lastName}
                  mode="chars"
                  triggerOnMount
                  enabled={ready}
                  stagger={0.024}
                  delay={0.28}
                />
              </span>
            </h1>

            {/* Rotating Creative Focus Line */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-l-2 border-[#c8ff2e] pl-4 font-mono text-xs tracking-[0.18em] text-[#9b9991] uppercase sm:text-sm">
              <span>Specializing in</span>
              <RotatingText
                texts={identity.rotatingDescriptors}
                className="font-semibold text-[#f2f0ea]"
              />
            </div>

            {/* Intro Copy */}
            <div className="mt-7 max-w-2xl">
              <BlurText
                text={identity.introduction}
                animateOnMount
                delay={0.025}
                className="text-base leading-relaxed text-[#f2f0ea]/80 sm:text-lg md:text-xl"
              />
            </div>

            {/* Actions */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnet strength={0.25}>
                <button
                  type="button"
                  onClick={() => onNavigate('experience')}
                  data-cursor="EXPLORE"
                  className="group inline-flex items-center gap-3 bg-[#c8ff2e] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#070709] uppercase transition-transform active:scale-95"
                >
                  <span>Explore Experience</span>
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </button>
              </Magnet>

              <Magnet strength={0.25}>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  data-cursor="CONNECT"
                  className="group inline-flex items-center gap-3 border border-[#f2f0ea]/25 bg-[#0e0f13]/80 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#f2f0ea] uppercase transition-colors hover:border-[#c8ff2e] hover:text-[#c8ff2e]"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </Magnet>
            </div>
          </div>

          {/* Right Column: Interactive 3D Monolith / Customizable Profile Frame */}
          <div
            ref={monolithRef}
            className="flex justify-center lg:col-span-5 lg:justify-end xl:col-span-4"
          >
            <AbstractMonolith
              profileImage={identity.profileImage}
              fullName={identity.fullName}
              monogram={identity.monogram}
              coordinates={identity.coordinates}
            />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 mx-auto mt-12 flex w-full max-w-7xl items-end justify-between border-t border-[#f2f0ea]/12 pt-5">
        <button
          type="button"
          onClick={() => onNavigate('experience')}
          className="group flex items-center gap-4 text-left"
          aria-label="Scroll to experience section"
        >
          <span className="relative block h-10 w-[1px] overflow-hidden bg-[#f2f0ea]/20">
            <span
              ref={scrollLineRef}
              className="absolute inset-x-0 top-0 h-full bg-[#c8ff2e]"
            />
          </span>
          <span className="font-mono text-[11px] tracking-[0.22em] text-[#9b9991] uppercase transition-colors group-hover:text-[#c8ff2e]">
            Scroll to explore archive
          </span>
        </button>

        <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[#9b9991] uppercase sm:inline">
          [ PORTFOLIO // EDITION 2026 ]
        </span>
      </div>
    </section>
  )
}
