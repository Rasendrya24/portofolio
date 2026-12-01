import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import SectionHeading from '../components/SectionHeading'
import TrueFocus from '../components/reactbits/TrueFocus'
import InfiniteScroll from '../components/reactbits/InfiniteScroll'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import AnimatedContent from '../components/reactbits/AnimatedContent'
import { portfolioData } from '../data/portfolioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function Skills() {
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0)
  const [focusedSkillIdx, setFocusedSkillIdx] = useState(0)
  const reducedMotion = useReducedMotion()

  const categories = portfolioData.skills
  const activeCategory = categories[activeCategoryIdx]
  const activeSkill =
    activeCategory.items[focusedSkillIdx] || activeCategory.items[0]

  const allSkillNames = useMemo(
    () => categories.flatMap((cat) => cat.items.map((item) => item.name)),
    [categories]
  )

  const handleCategoryChange = (idx) => {
    setActiveCategoryIdx(idx)
    setFocusedSkillIdx(0)
  }

  return (
    <section
      id="skills"
      className="relative border-b border-[#f2f0ea]/12 bg-[#08090c] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeading
          index="03"
          eyebrow="TECHNICAL DISCIPLINES"
          title="Capabilities &"
          accentWord="craft"
          subtitle="Interactive capability matrix organized across engineering, interface design, and creative production."
        />
      </div>

      {/* Infinite Scroll Kinetic Ribbon */}
      <div className="mb-14 border-y border-[#f2f0ea]/10 bg-[#050507] py-4">
        <InfiniteScroll items={allSkillNames} duration="44s" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Category Selector Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-10 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
        >
          {categories.map((cat, idx) => {
            const isSelected = idx === activeCategoryIdx
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(idx)}
                data-cursor="SELECT"
                className={`flex items-center justify-between border px-4 py-3.5 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-[#c8ff2e] bg-[#c8ff2e] text-[#070709]'
                    : 'border-[#f2f0ea]/14 bg-[#0c0d11] text-[#f2f0ea] hover:border-[#f2f0ea]/35'
                }`}
              >
                <div>
                  <span
                    className={`block font-mono text-[10px] tracking-[0.2em] uppercase ${
                      isSelected ? 'text-[#070709]/75' : 'text-[#c8ff2e]'
                    }`}
                  >
                    {cat.code}
                  </span>
                  <span className="font-display text-sm font-bold uppercase sm:text-base">
                    {cat.category}
                  </span>
                </div>
                <span
                  className={`font-mono text-xs ${
                    isSelected ? 'text-[#070709]' : 'text-[#9b9991]'
                  }`}
                >
                  [{String(cat.items.length).padStart(2, '0')}]
                </span>
              </button>
            )
          })}
        </div>

        {/* Active Category Interactive TrueFocus + Inspection Console */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <SpotlightCard className="p-6 md:p-10 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between border-b border-[#f2f0ea]/10 pb-4 font-mono text-xs tracking-[0.18em] text-[#9b9991] uppercase">
              <span>{activeCategory.code} // INTERACTIVE FOCUS</span>
              <span className="text-[#c8ff2e]">HOVER OR CLICK SKILL</span>
            </div>

            <p className="mb-8 max-w-xl text-sm leading-relaxed text-[#9b9991]">
              {activeCategory.summary}
            </p>

            <TrueFocus
              key={activeCategory.id}
              words={activeCategory.items.map((item) => item.name)}
              onFocusChange={(idx) => setFocusedSkillIdx(idx)}
              className="font-display text-2xl font-extrabold tracking-tight uppercase sm:text-3xl md:text-4xl"
            />
          </SpotlightCard>

          {/* Dynamic Hover-Triggered Inspection Panel */}
          <div className="flex flex-col justify-between border border-[#f2f0ea]/14 bg-[#0b0c10] p-6 md:p-8 lg:col-span-5">
            <div>
              <div className="mb-6 flex items-center justify-between font-mono text-xs tracking-[0.2em] uppercase">
                <span className="text-[#c8ff2e]">INSPECTOR // READOUT</span>
                <span className="text-[#9b9991]">
                  {String(focusedSkillIdx + 1).padStart(2, '0')} /{' '}
                  {String(activeCategory.items.length).padStart(2, '0')}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeCategory.id}-${activeSkill.name}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <span className="inline-block border border-[#3b82f6]/40 bg-[#3b82f6]/10 px-2.5 py-1 font-mono text-[11px] tracking-[0.18em] text-[#60a5fa] uppercase">
                    {activeSkill.tier}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#f2f0ea] uppercase">
                    {activeSkill.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#f2f0ea]/80 md:text-base">
                    {activeSkill.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 border-t border-[#f2f0ea]/10 pt-5">
              <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-[#9b9991] uppercase">
                All items in {activeCategory.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {activeCategory.items.map((item, idx) => {
                  const isCurrent = idx === focusedSkillIdx
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onMouseEnter={() => setFocusedSkillIdx(idx)}
                      onClick={() => setFocusedSkillIdx(idx)}
                      className={`border px-2.5 py-1 font-mono text-xs transition-colors ${
                        isCurrent
                          ? 'border-[#c8ff2e] bg-[#c8ff2e]/15 text-[#c8ff2e]'
                          : 'border-[#f2f0ea]/14 text-[#9b9991] hover:border-[#f2f0ea]/35 hover:text-[#f2f0ea]'
                      }`}
                    >
                      {item.name}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Full 6-Category Editorial Index */}
        <AnimatedContent className="mt-12" delay={0.08}>
          <div className="grid grid-cols-1 gap-px border border-[#f2f0ea]/12 bg-[#f2f0ea]/12 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, idx) => (
              <div
                key={cat.id}
                className="flex flex-col justify-between bg-[#070709] p-6 transition-colors hover:bg-[#0c0d12]"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase">
                    <span className="text-[#c8ff2e]">{cat.code}</span>
                    <button
                      type="button"
                      onClick={() => handleCategoryChange(idx)}
                      className="text-[#9b9991] underline-offset-4 hover:text-[#f2f0ea] hover:underline"
                    >
                      Focus
                    </button>
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#f2f0ea] uppercase">
                    {cat.category}
                  </h4>
                  <ul className="mt-4 space-y-2">
                    {cat.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between border-b border-[#f2f0ea]/6 pb-1.5 text-sm text-[#f2f0ea]/80"
                      >
                        <span>{item.name}</span>
                        <span className="font-mono text-[10px] tracking-wider text-[#9b9991] uppercase">
                          {item.tier}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </AnimatedContent>
      </div>
    </section>
  )
}
