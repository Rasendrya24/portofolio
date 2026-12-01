import { useCallback, useEffect, useState } from 'react'
import ClickSpark from './components/reactbits/ClickSpark'
import Noise from './components/reactbits/Noise'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Experience from './sections/Experience'
import Skills from './sections/Skills'
import Certificates from './sections/Certificates'
import Education from './sections/Education'
import Contact from './sections/Contact'
import { portfolioData } from './data/portfolioData'
import { useLenisScroll } from './hooks/useLenisScroll'
import { useReducedMotion } from './hooks/useReducedMotion'

export default function App() {
  const reducedMotion = useReducedMotion()
  const [preloaderDone, setPreloaderDone] = useState(reducedMotion)
  const [modalOpen, setModalOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')

  const lenisRef = useLenisScroll({
    disabled: reducedMotion,
    locked: !preloaderDone || modalOpen,
  })

  useEffect(() => {
    const ids = portfolioData.navigation.map((item) => item.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = useCallback(
    (id) => {
      const target = document.getElementById(id)
      if (!target) return

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -12 })
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
      }
    },
    [lenisRef, reducedMotion]
  )

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  }, [lenisRef, reducedMotion])

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true)
  }, [])

  return (
    <ClickSpark sparkColor="#c8ff2e" sparkRadius={26} sparkCount={8}>
      <Noise patternAlpha={12} refreshInterval={4} />
      <CustomCursor />
      <Preloader onComplete={handlePreloaderComplete} />

      <div className="relative min-h-screen bg-[#070709] text-[#f2f0ea]">
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main>
          <Hero onNavigate={scrollToSection} ready={preloaderDone} />
          <Experience />
          <Skills />
          <Certificates onModalChange={setModalOpen} />
          <Education />
          <Contact />
        </main>

        <Footer onScrollTop={handleScrollTop} />
      </div>
    </ClickSpark>
  )
}
