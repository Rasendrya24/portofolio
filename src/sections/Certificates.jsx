import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Award, ExternalLink, X } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import AnimatedContent from '../components/reactbits/AnimatedContent'
import Magnet from '../components/reactbits/Magnet'
import { portfolioData } from '../data/portfolioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function Certificates({ onModalChange }) {
  const [selectedCert, setSelectedCert] = useState(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    onModalChange?.(Boolean(selectedCert))
  }, [selectedCert, onModalChange])

  useEffect(() => {
    if (!selectedCert) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedCert])

  return (
    <section
      id="certificates"
      className="relative border-b border-[#f2f0ea]/12 bg-[#070709] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="04"
          eyebrow="VERIFIED CREDENTIALS"
          title="Certificates &"
          accentWord="honors"
          subtitle="Selected technical specializations and creative coding credentials. Click any plate to inspect full verification details."
        />

        {/* Asymmetrical Editorial Gallery */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {portfolioData.certificates.map((cert, idx) => {
            const isWide = idx === 0 || idx === 3
            return (
              <AnimatedContent
                key={cert.id}
                delay={idx * 0.06}
                className={isWide ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <SpotlightCard
                  as="article"
                  className="group flex h-full flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    data-cursor="INSPECT"
                    className="flex h-full w-full flex-col text-left focus:outline-none"
                  >
                    {/* Preview Image Plate */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#f2f0ea]/12 bg-[#0b0c10]">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-90 grayscale-[35%] transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 flex items-center gap-2 border border-[#f2f0ea]/20 bg-[#070709]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#c8ff2e] uppercase backdrop-blur-sm">
                        <Award className="h-3 w-3" />
                        <span>{cert.focus}</span>
                      </div>
                      <span className="absolute right-4 bottom-4 inline-flex items-center gap-1 border border-[#f2f0ea]/25 bg-[#070709]/90 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#f2f0ea] uppercase transition-colors group-hover:border-[#c8ff2e] group-hover:bg-[#c8ff2e] group-hover:text-[#070709]">
                        <span>Open Plate</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>

                    {/* Card Metadata */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.16em] text-[#9b9991] uppercase">
                          <span>{cert.issueDate}</span>
                          {cert.credentialId && (
                            <span className="text-[#c8ff2e]">ID // {cert.credentialId}</span>
                          )}
                        </div>
                        <h3 className="font-display text-xl font-bold leading-snug text-[#f2f0ea] uppercase transition-colors group-hover:text-[#c8ff2e] sm:text-2xl">
                          {cert.title}
                        </h3>
                      </div>

                      <p className="mt-4 border-t border-[#f2f0ea]/10 pt-3 font-mono text-xs text-[#9b9991]">
                        {cert.issuer}
                      </p>
                    </div>
                  </button>
                </SpotlightCard>
              </AnimatedContent>
            )
          })}
        </div>
      </div>

      {/* Detailed Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[9992] flex items-center justify-center bg-[#040406]/90 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#f2f0ea]/24 bg-[#0b0c10] shadow-[0_30px_120px_rgba(0,0,0,0.9)]"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-[#f2f0ea]/12 px-6 py-4">
                <span className="font-mono text-xs tracking-[0.2em] text-[#c8ff2e] uppercase">
                  CREDENTIAL ARCHIVE // {selectedCert.credentialId || 'VERIFIED'}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate details"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#f2f0ea]/20 text-[#f2f0ea] transition-colors hover:border-[#c8ff2e] hover:bg-[#c8ff2e] hover:text-[#070709]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Certificate Plate Image */}
              <div className="border-b border-[#f2f0ea]/12 bg-[#070709] p-4 md:p-6">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="mx-auto max-h-[46vh] w-full object-contain border border-[#f2f0ea]/10"
                />
              </div>

              {/* Certificate Metadata & Verification */}
              <div className="grid grid-cols-1 gap-8 p-6 md:grid-cols-12 md:p-8">
                <div className="md:col-span-8">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#9b9991] uppercase">
                    {selectedCert.focus}
                  </span>
                  <h3
                    id="cert-modal-title"
                    className="mt-2 font-display text-2xl font-extrabold text-[#f2f0ea] uppercase sm:text-3xl"
                  >
                    {selectedCert.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#f2f0ea]/80 md:text-base">
                    {selectedCert.summary}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-6 border-t border-[#f2f0ea]/12 pt-5 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                  <dl className="space-y-4 font-mono text-xs">
                    <div>
                      <dt className="tracking-[0.18em] text-[#9b9991] uppercase">
                        Issuing Organization
                      </dt>
                      <dd className="mt-1 text-sm text-[#f2f0ea]">{selectedCert.issuer}</dd>
                    </div>
                    <div>
                      <dt className="tracking-[0.18em] text-[#9b9991] uppercase">
                        Issue Date
                      </dt>
                      <dd className="mt-1 text-sm text-[#f2f0ea]">{selectedCert.issueDate}</dd>
                    </div>
                    {selectedCert.credentialId && (
                      <div>
                        <dt className="tracking-[0.18em] text-[#9b9991] uppercase">
                          Credential ID
                        </dt>
                        <dd className="mt-1 text-sm text-[#c8ff2e]">
                          {selectedCert.credentialId}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {selectedCert.verificationUrl ? (
                    <Magnet strength={0.2}>
                      <a
                        href={selectedCert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 bg-[#c8ff2e] px-4 py-3 font-mono text-xs font-semibold tracking-[0.16em] text-[#070709] uppercase transition-opacity hover:opacity-90"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Magnet>
                  ) : (
                    <div className="border border-[#f2f0ea]/14 px-3 py-2.5 font-mono text-[11px] tracking-wider text-[#9b9991] uppercase">
                      Physical / Internal Archive Record
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
