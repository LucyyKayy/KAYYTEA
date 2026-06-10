'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/RevealText'

/*
 * ──────────────────────────────────────────────────────────────────────────
 * ASSET PLACEMENT INSTRUCTIONS
 *
 * Place your product images at:
 *   /public/images/kayy_tea_green.png      → Green Tea
 *   /public/images/kayy_tea_lemon.png      → Lemon Tea
 *   /public/images/kayy_tea_tangawizi.png  → Tangawizi Tea
 *
 * The src paths below reference these locations.
 * ──────────────────────────────────────────────────────────────────────────
 */

const teas = [
  {
    id: 'Lemon',
    name: 'Lemon',
    subtitle: 'Premium Spiced Black Tea',
    descriptor: 'No. 01',
    description:
      'A bold symphony of hand-selected ginger root, warm cinnamon bark, and rare cardamom — steeped in the tradition of East African masala. Awakens the senses with quiet intensity.',
    note: 'Tasting notes: Ginger · Clove · Warm Spice · Earthy Finish',
    bags: '20 Pyramid Tea Bags · 40g',
    image: '/images/kayy_tea_tangawizi.png',
    accentColor: '#6B3FA0',
    accentLight: 'rgba(107, 63, 160, 0.15)',
    tagColor: 'from-purple-900/60 to-[#6B3FA0]/20',
  },
  {
    id: 'Tangawizi',
    name: 'Tangawizi',
    subtitle: 'Premium Black Tea',
    descriptor: 'No. 02',
    description:
      'Sun-ripened lemon essence woven through the finest single-estate black leaves. A striking citrus brightness that lingers long after the last sip, cool and clarifying.',
    note: 'Tasting notes: Bright Lemon · Black Tea · Citrus Zest · Clean Finish',
    bags: '20 Pyramid Tea Bags · 40g',
    image: '/images/kayy_tea_lemon.png',
    accentColor: '#C9A84C',
    accentLight: 'rgba(201, 168, 76, 0.12)',
    tagColor: 'from-stone-900/60 to-[#C9A84C]/15',
  },
  {
    id: 'green',
    name: 'Green',
    subtitle: 'Premium Green Tea',
    descriptor: 'No. 03',
    description:
      'Jade-green leaves harvested at the precise moment of peak freshness. Velvet-smooth, with a gentle vegetal sweetness and the meditative calm of ancient tea ceremony tradition.',
    note: 'Tasting notes: Grassy Sweetness · Vegetal · Soft Umami · Clean',
    bags: '20 Pyramid Tea Bags · 40g',
    image: '/images/kayy_tea_green.png',
    accentColor: '#2D6A4F',
    accentLight: 'rgba(45, 106, 79, 0.15)',
    tagColor: 'from-emerald-deep/60 to-emerald-rich/15',
  },
]

export default function CollectionSection() {
  const headingRef = useRef(null)
  const isHeadingInView = useInView(headingRef, { once: true, amount: 0.3 })

  return (
    <section id="collection" className="relative py-28 md:py-40 bg-obsidian overflow-hidden">
      {/* Ambient decoration */}
      <div className="absolute top-0 left-0 right-0 divider-gold" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-rich/20 to-transparent" />

      {/* Section header */}
      <div ref={headingRef} className="section-padding text-center mb-20 md:mb-28">
        <FadeIn>
          <span className="eyebrow block mb-6">The Collection</span>
        </FadeIn>
        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: '100%' }}
            animate={isHeadingInView ? { y: '0%' } : {}}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-xl font-light text-cream"
          >
            The KAYY{' '}
            <span className="italic font-normal text-gold-gradient">Collection</span>
          </motion.h2>
        </div>
        <FadeIn delay={0.5} className="mt-6 max-w-xl mx-auto">
          <p className="font-body text-editorial text-cream/45">
            Each blend is a world unto itself — meticulously sourced, expertly composed, 
            and presented as the luxury object it truly is.
          </p>
        </FadeIn>
      </div>

      {/* Product Cards */}
      <StaggerContainer
        className="section-padding grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto"
        staggerDelay={0.15}
      >
        {teas.map((tea, index) => (
          <StaggerItem key={tea.id}>
            <TeaCard tea={tea} index={index} />
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Footer note */}
      <FadeIn delay={0.3} className="text-center mt-20 section-padding">
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-rich/30" />
          <span className="eyebrow text-[0.6rem] text-cream/30">20 Pyramid Tea Bags · 40g Per Box</span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-rich/30" />
        </div>
        <motion.button
          whileHover={{ scale: 1.02, borderColor: 'rgba(201, 168, 76, 0.7)' }}
          whileTap={{ scale: 0.98 }}
          className="btn-luxury px-12 py-4 border border-gold-rich/30 text-gold-light hover:bg-gold-rich/8 transition-all duration-500"
        >
          View Full Collection
        </motion.button>
      </FadeIn>
    </section>
  )
}

function TeaCard({ tea, index }: { tea: (typeof teas)[0]; index: number }) {
  return (
    <motion.div
      className="product-card group relative rounded-none overflow-hidden"
      style={{ backgroundColor: '#0D1410' }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Card inner border */}
      <div
        className="absolute inset-0 rounded-none pointer-events-none z-20 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
        style={{
          boxShadow: `inset 0 0 0 1px ${tea.accentColor}30`,
        }}
      />

      {/* Image container */}
      <div className="relative w-full aspect-[3/4] overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: `radial-gradient(ellipse at center, ${tea.accentLight} 0%, transparent 70%)` }}
        />

        <motion.div className="product-image w-full h-full relative">
          <Image
            src={tea.image}
            alt={`KAYY TEA ${tea.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center"
            priority={index === 0}
          />
        </motion.div>

        {/* Image overlay gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-t ${tea.tagColor} opacity-60`}
        />

        {/* Descriptor badge */}
        <div className="absolute top-5 left-5 z-10">
          <span
            className="eyebrow text-[0.6rem] px-3 py-1.5"
            style={{
              background: 'rgba(8,10,7,0.7)',
              border: `1px solid ${tea.accentColor}50`,
              color: tea.accentColor === '#C9A84C' ? '#E8C97A' : '#C9A84C',
            }}
          >
            {tea.descriptor}
          </span>
        </div>
      </div>

      {/* Card content */}
      <div className="relative z-10 p-7 border-t border-gold-rich/8">
        {/* Tea name */}
        <div className="mb-4">
          <h3 className="font-display text-2xl md:text-3xl font-light text-cream capitalize mb-1">
            {tea.name}
          </h3>
          <p className="eyebrow text-[0.6rem] text-cream/35">{tea.subtitle}</p>
        </div>

        {/* Description — reveals on hover on desktop */}
        <p className="font-body text-[0.9rem] leading-relaxed text-cream/50 mb-5 line-clamp-3 md:line-clamp-none">
          {tea.description}
        </p>

        {/* Tasting note */}
        <p
          className="font-sans text-[0.62rem] tracking-wider mb-6 transition-colors duration-500"
          style={{ color: `${tea.accentColor}90` }}
        >
          {tea.note}
        </p>

        {/* Bag count */}
        <div className="flex items-center justify-between">
          <span className="font-sans text-[0.62rem] tracking-wider text-cream/25">{tea.bags}</span>
          <motion.button
            whileHover={{ x: 4 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2 font-sans text-[0.65rem] tracking-[0.15em] uppercase"
            style={{ color: tea.accentColor === '#C9A84C' ? '#E8C97A' : '#C9A84C' }}
          >
            Discover
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M0 4H11M8 1L11 4L8 7" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round"/>
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Bottom accent line */}
      <motion.div
        className="absolute bottom-0 left-0 h-px w-full"
        style={{ background: `linear-gradient(90deg, transparent, ${tea.accentColor}60, transparent)` }}
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.div>
  )
}
