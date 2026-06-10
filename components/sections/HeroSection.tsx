'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoLoaded, setVideoLoaded] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4])

  const scrollToCollection = () => {
    document.querySelector('#collection')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToStory = () => {
    document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[600px] overflow-hidden bg-obsidian"
      aria-label="Hero"
    >
      {/* ── Video Background ── */}
      <motion.div
        className="absolute inset-0 parallax-container"
        style={{ scale: videoScale }}
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          onCanPlay={() => setVideoLoaded(true)}
          className="hero-video absolute inset-0 w-full h-full"
          aria-hidden="true"
          /*
           * ──────────────────────────────────────────────────────────────
           * ASSET PLACEMENT INSTRUCTION
           * Place your hero video at:  /public/videos/hero-video.mp4
           * The src below references that path.
           * ──────────────────────────────────────────────────────────────
           */
          src="/videos/hero-video.mp4"
        />
        {/* Fallback poster / preload still */}
        <div className="absolute inset-0 bg-obsidian" style={{ opacity: videoLoaded ? 0 : 1, transition: 'opacity 1.5s ease' }} />
      </motion.div>

      {/* ── Cinematic overlays ── */}
      <motion.div
        className="absolute inset-0 cinematic-overlay"
        style={{ opacity: overlayOpacity }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(8,10,7,0.7) 100%)',
        }}
      />
      {/* Bottom fade to content */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-obsidian to-transparent" />

      {/* ── Hero Content ── */}
      <motion.div
        className="relative z-10 h-full flex flex-col items-center justify-center section-padding text-center"
        style={{ y: textY }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="w-12 h-px bg-gold-rich/60" />
          <span className="eyebrow text-[0.65rem] tracking-[0.3em]">Nairobi · Kenya</span>
          <div className="w-12 h-px bg-gold-rich/60" />
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.2, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-2xl font-light tracking-[0.15em] text-gold-shimmer leading-none"
          >
            KAYY
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.2, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-xl font-extralight tracking-[0.5em] text-cream/90 leading-none"
          >
            TEA
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-body italic text-[1.1rem] md:text-[1.35rem] text-cream/75 tracking-wide mb-4 max-w-lg"
        >
          "An extraordinary tea experience."
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="font-sans text-[0.72rem] tracking-[0.12em] text-cream/45 max-w-md mb-14"
        >
          Rare blends crafted with elegance, tradition, and a modern luxury touch.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(201, 168, 76, 0.15)' }}
            whileTap={{ scale: 0.98 }}
            onClick={scrollToCollection}
            className="btn-luxury px-10 py-4 border border-gold-rich/50 text-gold-light hover:border-gold-rich transition-all duration-400 min-w-[200px]"
          >
            Explore Collection
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={scrollToStory}
            className="btn-luxury px-10 py-4 text-cream/60 hover:text-cream/90 transition-colors duration-400 min-w-[200px]"
          >
            <span className="mr-2 text-gold-rich/50">—</span>
            Discover Our Story
          </motion.button>
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
            <rect x="6" y="1" width="4" height="10" rx="2" stroke="rgba(201,168,76,0.5)" strokeWidth="1"/>
            <motion.rect
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              x="7" y="3" width="2" height="3" rx="1"
              fill="rgba(201,168,76,0.7)"
            />
            <path d="M4 16L8 21L12 16" stroke="rgba(201,168,76,0.4)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
        <span className="eyebrow text-[0.55rem] text-cream/30">Scroll</span>
      </motion.div>
    </section>
  )
}
