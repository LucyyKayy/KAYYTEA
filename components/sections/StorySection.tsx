'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { FadeIn } from '@/components/ui/RevealText'

const storyPillars = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3C14 3 5 9 5 16C5 20.9706 9.02944 25 14 25C18.9706 25 23 20.9706 23 16C23 9 14 3 14 3Z" stroke="#C9A84C" strokeWidth="0.8" fill="none"/>
        <path d="M14 6C14 6 8 11 8 16" stroke="#C9A84C" strokeWidth="0.6" strokeLinecap="round"/>
      </svg>
    ),
    heading: 'Rare Origins',
    body: 'Our leaves are sourced from high-altitude gardens in East Africa and Asia, chosen for their mineral-rich soil and unhurried growth — the foundation of exceptional flavour.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="#C9A84C" strokeWidth="0.8"/>
        <path d="M14 8V14L18 18" stroke="#C9A84C" strokeWidth="0.8" strokeLinecap="round"/>
      </svg>
    ),
    heading: 'Patient Craft',
    body: 'Each blend is the result of months of composition — layering, resting, and tasting until the proportions achieve the harmony we demand. Nothing is rushed at KAYY.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M7 14C7 10.134 10.134 7 14 7C17.866 7 21 10.134 21 14" stroke="#C9A84C" strokeWidth="0.8"/>
        <path d="M5 17C5 14.239 9.03 12 14 12C18.97 12 23 14.239 23 17V19C23 21.761 18.97 24 14 24C9.03 24 5 21.761 5 19V17Z" stroke="#C9A84C" strokeWidth="0.8"/>
      </svg>
    ),
    heading: 'Intentional Living',
    body: 'KAYY TEA is designed for those who choose their moments deliberately — who understand that a cup of tea is not an interruption, but an invitation to return to oneself.',
  },
]

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef(null)
  const isInView = useInView(textRef, { once: true, amount: 0.2 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-28 md:py-44 overflow-hidden"
      style={{ backgroundColor: '#070908' }}
    >
      {/* Parallax background texture */}
      <motion.div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          y: bgY,
          backgroundImage: `repeating-linear-gradient(
            0deg, transparent, transparent 49px,
            rgba(201,168,76,0.3) 49px, rgba(201,168,76,0.3) 50px
          ),
          repeating-linear-gradient(
            90deg, transparent, transparent 49px,
            rgba(201,168,76,0.3) 49px, rgba(201,168,76,0.3) 50px
          )`,
        }}
      />

      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-rich/25 to-transparent" />

      <div className="section-padding max-w-7xl mx-auto">
        {/* Magazine-style two-column header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 mb-24 md:mb-36 items-end">
          {/* Left: Eyebrow + big headline */}
          <div ref={textRef}>
            <FadeIn delay={0}>
              <span className="eyebrow block mb-8">Our Philosophy</span>
            </FadeIn>
            <div className="overflow-hidden mb-4">
              <motion.h2
                initial={{ y: '110%' }}
                animate={isInView ? { y: '0%' } : {}}
                transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-display-xl font-light text-cream leading-none"
              >
                Beyond Tea.
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '110%' }}
                animate={isInView ? { y: '0%' } : {}}
                transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-display-xl font-semibold italic text-gold-gradient leading-none"
              >
                A Ritual.
              </motion.h2>
            </div>
          </div>

          {/* Right: Editorial text block */}
          <FadeIn delay={0.5}>
            <div className="space-y-6">
              <p className="font-body text-editorial text-cream/60 leading-relaxed">
                KAYY TEA was born from a conviction that the finest things in life deserve to be savoured 
                with full attention. In a world that accelerates without pause, we offer a counterpoint — 
                a moment of deliberate stillness, held within a cup.
              </p>
              <p className="font-body text-editorial text-cream/40 leading-relaxed">
                We draw from the rich tea traditions of East Africa, India, and the Far East — 
                honouring the wisdom of each, while composing blends that speak with a singular, 
                contemporary voice.
              </p>
              <div className="pt-4">
                <motion.button
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-3 font-sans text-[0.68rem] tracking-[0.2em] uppercase text-gold-rich hover:text-gold-light transition-colors duration-300"
                >
                  Read Our Manifesto
                  <div className="w-8 h-px bg-gold-rich" />
                </motion.button>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gold-rich/10">
          {storyPillars.map((pillar, i) => (
            <motion.div
              key={pillar.heading}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`p-10 md:p-12 group hover:bg-emerald-deep/20 transition-colors duration-500 ${
                i > 0 ? 'border-t md:border-t-0 md:border-l border-gold-rich/10' : ''
              }`}
            >
              <div className="mb-6 opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                {pillar.icon}
              </div>
              <h3 className="font-display text-xl text-cream mb-4 group-hover:text-gold-light transition-colors duration-400">
                {pillar.heading}
              </h3>
              <p className="font-body text-[0.95rem] leading-relaxed text-cream/45 group-hover:text-cream/60 transition-colors duration-400">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Full-width quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="mt-28 md:mt-44 text-center max-w-4xl mx-auto"
        >
          <div className="text-gold-rich/40 font-display text-6xl leading-none mb-4">"</div>
          <blockquote className="font-display text-display-md font-light italic text-cream/75 leading-relaxed">
            Tea is a ceremony of the unhurried. In that stillness, 
            there is everything.
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="w-8 h-px bg-gold-rich/40" />
            <span className="eyebrow text-[0.6rem] text-cream/35">KAYY TEA · Nairobi</span>
            <div className="w-8 h-px bg-gold-rich/40" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
