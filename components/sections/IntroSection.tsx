'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FadeIn } from '@/components/ui/RevealText'

export default function IntroSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref} className="relative py-32 md:py-44 section-padding overflow-hidden bg-obsidian">
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-radial-emerald opacity-30 pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Gold divider line animated in */}
        <FadeIn delay={0} className="flex items-center justify-center gap-6 mb-16">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'right' }}
            className="w-20 h-px bg-gradient-to-l from-gold-rich/60 to-transparent"
          />
          <span className="eyebrow text-[0.65rem]">Est. 2024</span>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="w-20 h-px bg-gradient-to-r from-gold-rich/60 to-transparent"
          />
        </FadeIn>

        {/* Statement quote */}
        <div className="overflow-hidden mb-6">
          <motion.h2
            initial={{ y: '100%' }}
            animate={isInView ? { y: '0%' } : { y: '100%' }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-lg font-light italic text-cream leading-tight"
          >
            Where every cup becomes
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-12">
          <motion.h2
            initial={{ y: '100%' }}
            animate={isInView ? { y: '0%' } : { y: '100%' }}
            transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-lg font-semibold text-gold-gradient leading-tight"
          >
            a conscious ritual.
          </motion.h2>
        </div>

        <FadeIn delay={0.7} className="max-w-2xl mx-auto mb-16">
          <p className="font-body text-editorial text-cream/55 leading-relaxed">
            KAYY TEA is not merely a beverage. It is a philosophy of intentional living — 
            a belief that the finest moments arise from the marriage of rare ingredients, 
            patient craft, and unhurried presence.
          </p>
        </FadeIn>

        {/* Three pillars */}
        <FadeIn delay={0.9}>
          <div className="grid grid-cols-3 gap-0 max-w-lg mx-auto">
            {[
              { value: '20', unit: 'Bags', label: 'Per box' },
              { value: '3', unit: 'Varieties', label: 'Signature blends' },
              { value: '100%', unit: '', label: 'Natural ingredients' },
            ].map((stat, i) => (
              <div key={i} className={`py-6 flex flex-col items-center ${i === 1 ? 'border-x border-gold-rich/15' : ''}`}>
                <span className="font-display text-2xl md:text-3xl text-gold-light font-light">{stat.value}</span>
                {stat.unit && <span className="eyebrow text-[0.6rem] text-gold-rich/70 mt-0.5">{stat.unit}</span>}
                <span className="font-sans text-[0.65rem] text-cream/35 tracking-wider mt-2">{stat.label}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
