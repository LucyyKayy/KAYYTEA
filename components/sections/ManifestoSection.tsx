'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FadeIn } from '@/components/ui/RevealText'

const manifestoLines = [
  'We believe tea is not a habit.',
  'It is a decision.',
  'A chosen pause.',
  'An act of quiet defiance against the rush.',
]

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1])
  const textOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.6])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #080A07 0%, #0A0F0B 50%, #080A07 100%)' }}
    >
      {/* Emerald ambient glow */}
      <div className="absolute inset-0 bg-radial-emerald opacity-25 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gold opacity-10 pointer-events-none" />

      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-rich/25 to-transparent" />

      <motion.div
        style={{ opacity: textOpacity }}
        className="section-padding w-full max-w-5xl mx-auto text-center py-24 md:py-44 relative z-10"
      >
        <FadeIn delay={0}>
          <span className="eyebrow block mb-16">The KAYY Manifesto</span>
        </FadeIn>

        {/* Manifesto lines staggered */}
        <div className="mb-16 space-y-4">
          {manifestoLines.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.p
                initial={{ y: '110%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{
                  duration: 1,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`font-display leading-snug ${
                  i % 2 === 0
                    ? 'text-display-md font-light text-cream'
                    : 'text-display-md font-semibold italic text-gold-gradient'
                }`}
              >
                {line}
              </motion.p>
            </div>
          ))}
        </div>

        <FadeIn delay={0.6} className="mb-16">
          <p className="font-body text-editorial text-cream/40 max-w-lg mx-auto">
            This is an invitation. To step away from the noise, even briefly. 
            To hold something beautiful and warm, and simply be with it.
          </p>
        </FadeIn>

        {/* CTA cluster */}
        <FadeIn delay={0.8}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <motion.button
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 40px rgba(201, 168, 76, 0.2)',
              }}
              whileTap={{ scale: 0.98 }}
              className="btn-luxury px-12 py-5 border border-gold-rich/50 bg-gold-rich/8 text-gold-light hover:bg-gold-rich/15 hover:border-gold-rich/80 transition-all duration-500 min-w-[220px]"
            >
              Explore Collection
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-luxury px-12 py-5 border border-cream/10 text-cream/50 hover:text-cream/75 hover:border-cream/20 transition-all duration-400 min-w-[220px]"
            >
              Join the Ritual
            </motion.button>
          </div>
        </FadeIn>

        {/* Brand mark */}
        <FadeIn delay={1}>
          <div className="flex flex-col items-center gap-3 opacity-40">
            <svg width="24" height="30" viewBox="0 0 24 30" fill="none">
              <path
                d="M12 2C12 2 3 8 3 15C3 19.9706 7.02944 24 12 24C16.9706 24 21 19.9706 21 15C21 8 12 2 12 2Z"
                stroke="#C9A84C"
                strokeWidth="0.9"
                fill="none"
              />
              <path d="M12 5C12 5 6 10 6 15" stroke="#C9A84C" strokeWidth="0.6" strokeLinecap="round"/>
              <line x1="12" y1="24" x2="12" y2="28" stroke="#C9A84C" strokeWidth="0.9" strokeLinecap="round"/>
            </svg>
            <span className="font-display text-sm tracking-[0.4em] text-gold-rich">KAYY TEA</span>
            <span className="font-sans text-[0.55rem] tracking-[0.3em] text-cream/30">NAIROBI · KENYA</span>
          </div>
        </FadeIn>
      </motion.div>
    </section>
  )
}
