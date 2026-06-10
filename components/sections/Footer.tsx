'use client'

import { motion } from 'framer-motion'
import { FadeIn } from '@/components/ui/RevealText'

const footerLinks = {
  Collection: ['Tangawizi Tea', 'Lemon Tea', 'Green Tea', 'Gift Sets'],
  Company: ['Our Story', 'Philosophy', 'Sourcing', 'Press'],
  Connect: ['Instagram', 'Pinterest', 'Contact Us', 'Newsletter'],
}

export default function Footer() {
  return (
    <footer className="relative bg-obsidian border-t border-gold-rich/10 overflow-hidden">
      {/* Top fade */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-rich/20 to-transparent" />

      <div className="section-padding py-20 md:py-28">
        <div className="max-w-7xl mx-auto">

          {/* Top row: Brand + Links */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-20 pb-20 border-b border-gold-rich/8">
            {/* Brand column */}
            <div className="md:col-span-1">
              <FadeIn>
                <div className="mb-6">
                  <div className="flex flex-col items-start gap-1 mb-6">
                    <svg width="20" height="24" viewBox="0 0 20 24" fill="none" className="mb-2">
                      <path d="M10 1C10 1 2 7 2 13C2 17.9706 5.58172 22 10 22C14.4183 22 18 17.9706 18 13C18 7 10 1 10 1Z" stroke="#C9A84C" strokeWidth="1" fill="none"/>
                      <path d="M10 4C10 4 4 9 4 13" stroke="#C9A84C" strokeWidth="0.7" strokeLinecap="round"/>
                      <line x1="10" y1="22" x2="10" y2="24" stroke="#C9A84C" strokeWidth="1" strokeLinecap="round"/>
                    </svg>
                    <span className="font-display text-lg tracking-[0.3em] text-gold-light">KAYY</span>
                    <span className="font-sans text-[0.5rem] tracking-[0.45em] text-gold-rich/60">TEA</span>
                  </div>
                  <p className="font-body text-[0.9rem] leading-relaxed text-cream/35 max-w-xs">
                    An extraordinary tea experience. Rare blends crafted for those who 
                    live with intention.
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([category, links], i) => (
              <FadeIn key={category} delay={0.1 + i * 0.08}>
                <div>
                  <h4 className="eyebrow text-[0.65rem] mb-6 text-cream/50">{category}</h4>
                  <ul className="space-y-4">
                    {links.map((link) => (
                      <li key={link}>
                        <motion.a
                          href="#"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                          className="font-sans text-[0.72rem] tracking-wide text-cream/35 hover:text-gold-light transition-colors duration-300 block"
                        >
                          {link}
                        </motion.a>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Bottom row */}
          <FadeIn>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-cream/25">
              <p className="font-sans text-[0.65rem] tracking-wider">
                © {new Date().getFullYear()} KAYY TEA. All rights reserved.
              </p>
              <div className="flex items-center gap-8">
                <span className="font-sans text-[0.65rem] tracking-wider">Nairobi, Kenya</span>
                <div className="w-px h-4 bg-gold-rich/20" />
                <a href="#" className="font-sans text-[0.65rem] tracking-wider hover:text-cream/50 transition-colors duration-300">
                  Privacy Policy
                </a>
                <div className="w-px h-4 bg-gold-rich/20" />
                <a href="#" className="font-sans text-[0.65rem] tracking-wider hover:text-cream/50 transition-colors duration-300">
                  Terms
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </footer>
  )
}
