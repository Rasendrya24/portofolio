import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Magnet from './reactbits/Magnet'
import { portfolioData } from '../data/portfolioData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ onScrollTop }) {
  const [jakartaTime, setJakartaTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
        setJakartaTime(`${formatted} WIB`)
      } catch {
        setJakartaTime('UTC+7')
      }
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <footer className="border-t border-[#f2f0ea]/12 bg-[#060608] px-6 py-10 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#f2f0ea]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#c8ff2e] uppercase">
              [ END OF TRANSMISSION ]
            </p>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-[#f2f0ea] uppercase sm:text-3xl">
              {portfolioData.identity.fullName}
            </p>
          </div>

          <Magnet strength={0.28}>
            <button
              type="button"
              onClick={onScrollTop}
              data-cursor="TOP"
              className="group inline-flex items-center gap-3 border border-[#f2f0ea]/25 bg-[#0e0f13] px-5 py-3 font-mono text-xs tracking-[0.2em] text-[#f2f0ea] uppercase transition-colors hover:border-[#c8ff2e] hover:bg-[#c8ff2e] hover:text-[#070709]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </Magnet>
        </div>

        <div className="flex flex-col justify-between gap-4 font-mono text-xs tracking-[0.14em] text-[#9b9991] uppercase sm:flex-row sm:items-center">
          <span>
            &copy; {CURRENT_YEAR} {portfolioData.identity.monogram}. Engineered with React, GSAP &amp; Lenis.
          </span>
          <div className="flex items-center gap-6">
            <span>LOCAL TIME // {jakartaTime}</span>
            <span className="text-[#c8ff2e]">SYSTEMS NOMINAL</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
