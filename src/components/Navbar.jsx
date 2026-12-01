import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Magnet from './reactbits/Magnet'
import { portfolioData } from '../data/portfolioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleLinkClick = (id) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-6">
        <div
          className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between border transition-all duration-300 ${
            scrolled
              ? 'border-[#f2f0ea]/18 bg-[#070709]/88 px-4 py-3 backdrop-blur-md md:px-6'
              : 'border-transparent bg-transparent px-2 py-2'
          }`}
        >
          <Magnet strength={0.2}>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault()
                handleLinkClick('about')
              }}
              data-cursor="HOME"
              className="group flex items-center gap-3"
            >
              <span className="flex h-8 w-8 items-center justify-center border border-[#c8ff2e]/70 bg-[#c8ff2e]/10 font-mono text-xs font-semibold text-[#c8ff2e] transition-colors group-hover:bg-[#c8ff2e] group-hover:text-[#070709]">
                {portfolioData.identity.monogram}
              </span>
              <span className="hidden font-mono text-xs tracking-[0.2em] text-[#f2f0ea]/80 uppercase sm:inline">
                Rasendrya.F
              </span>
            </a>
          </Magnet>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {portfolioData.navigation.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(item.id)
                  }}
                  className={`relative px-3.5 py-2 font-mono text-xs tracking-[0.16em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#070709]'
                      : 'text-[#9b9991] hover:text-[#f2f0ea]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 -z-10 bg-[#c8ff2e]"
                    />
                  )}
                  <span className="mr-1.5 opacity-60">{item.code}</span>
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Magnet strength={0.22}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick('contact')
                }}
                data-cursor="HIRE"
                className="hidden items-center gap-1.5 border border-[#f2f0ea]/25 bg-[#0e0f13] px-3.5 py-2 font-mono text-xs tracking-[0.16em] text-[#f2f0ea] uppercase transition-colors hover:border-[#c8ff2e] hover:bg-[#c8ff2e] hover:text-[#070709] sm:inline-flex"
              >
                <span>Collaborate</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnet>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#f2f0ea]/20 bg-[#0e0f13] text-[#f2f0ea] transition-colors hover:border-[#c8ff2e] hover:text-[#c8ff2e] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#070709]/98 px-6 pt-24 pb-10 backdrop-blur-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#f2f0ea]/12">
              {portfolioData.navigation.map((item, idx) => {
                const isActive = activeSection === item.id
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(item.id)
                    }}
                    initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reducedMotion ? 0 : 0.04 * idx, duration: 0.35 }}
                    className="flex items-center justify-between py-4"
                  >
                    <span
                      className={`font-display text-3xl font-bold uppercase ${
                        isActive ? 'text-[#c8ff2e]' : 'text-[#f2f0ea]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-xs tracking-widest text-[#9b9991]">
                      /{item.code}
                    </span>
                  </motion.a>
                )
              })}
            </nav>

            <div className="border-t border-[#f2f0ea]/12 pt-5 font-mono text-xs text-[#9b9991]">
              <p className="text-[#c8ff2e] uppercase">{portfolioData.identity.availability}</p>
              <p className="mt-1">{portfolioData.identity.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
