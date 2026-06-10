'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'

const navLinks = [
  { label: 'Collection', href: '#collection' },
  { label: 'Our Story', href: '#story' },
  { label: 'Experience', href: '#experience' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setScrolled(latest > 80)
    })
    return unsubscribe
  }, [scrollY])

  const scrollToSection = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'nav-blur bg-obsidian/80 border-b border-gold-rich/10 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="section-padding flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col items-center group">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              {/* Leaf icon */}
              <svg
                width="22"
                height="26"
                viewBox="0 0 22 26"
                fill="none"
                className="mb-1 opacity-90"
              >
                <path
                  d="M11 1C11 1 2 7 2 14C2 18.9706 6.02944 23 11 23C15.9706 23 20 18.9706 20 14C20 7 11 1 11 1Z"
                  stroke="#C9A84C"
                  strokeWidth="1.2"
                  fill="none"
                />
                <path
                  d="M11 4C11 4 5 9 5 14"
                  stroke="#C9A84C"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                />
                <line
                  x1="11"
                  y1="23"
                  x2="11"
                  y2="25"
                  stroke="#C9A84C"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-display text-[1.1rem] font-semibold tracking-[0.3em] text-gold-light">
                KAYY
              </span>
              <span className="font-sans text-[0.55rem] tracking-[0.45em] text-gold-rich/70 -mt-0.5">
                TEA
              </span>
            </motion.div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="font-sans text-[0.68rem] tracking-[0.2em] uppercase text-cream/60 hover:text-gold-light transition-colors duration-300 hover-line"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('#collection')}
              className="btn-luxury px-6 py-2.5 border border-gold-rich/40 text-gold-light hover:bg-gold-rich/10 hover:border-gold-rich/70 transition-all duration-400"
            >
              Shop Now
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
              transition={{ duration: 0.3 }}
              className="block w-6 h-px bg-gold-rich"
            />
            <motion.span
              animate={{ opacity: menuOpen ? 0 : 1, x: menuOpen ? 10 : 0 }}
              transition={{ duration: 0.3 }}
              className="block w-4 h-px bg-gold-rich"
            />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
              transition={{ duration: 0.3 }}
              className="block w-6 h-px bg-gold-rich"
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <motion.div
        initial={{ opacity: 0, x: '100%' }}
        animate={{ opacity: menuOpen ? 1 : 0, x: menuOpen ? '0%' : '100%' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-40 bg-obsidian/98 flex flex-col items-center justify-center md:hidden"
      >
        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.button
              key={link.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: menuOpen ? 1 : 0, y: menuOpen ? 0 : 20 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => scrollToSection(link.href)}
              className="font-display text-3xl text-cream hover:text-gold-light transition-colors duration-300"
            >
              {link.label}
            </motion.button>
          ))}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: menuOpen ? 1 : 0, y: menuOpen ? 0 : 20 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            onClick={() => scrollToSection('#collection')}
            className="mt-6 btn-luxury px-8 py-3 border border-gold-rich/40 text-gold-light text-sm"
          >
            Shop Now
          </motion.button>
        </div>
      </motion.div>
    </>
  )
}
