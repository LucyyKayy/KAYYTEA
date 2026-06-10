'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { FadeIn } from '@/components/ui/RevealText'

const experiences = [
  {
    id: 'morning',
    label: '6 : 00 AM',
    heading: 'The Morning Ritual',
    body: 'Before the day begins, there is this. A glass cup warming between your palms. The subtle unfurling of green leaves. The quiet before everything.',
    image: '/images/kayy_tea_green.png',
    accent: '#2D6A4F',
    position: 'left',
  },
  {
    id: 'afternoon',
    label: '3 : 30 PM',
    heading: 'The Afternoon Pause',
    body: 'A moment carved from the middle of the day. The brightness of lemon against deep black tea cuts cleanly through the afternoon.',
    image: '/images/kayy_tea_lemon.png',
    accent: '#C9A84C',
    position: 'right',
  },
  {
    id: 'evening',
    label: '8 : 00 PM',
    heading: 'The Evening Warming',
    body: 'As the city cools, the warmth of ginger and clove draws near. Tangawizi wraps the senses in the depth of East African spice, and the evening becomes its own ceremony.',
    image: '/images/kayy_tea_tangawizi.png',
    accent: '#6B3FA0',
    position: 'left',
  },
]

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative bg-obsidian py-24 md:py-40 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-rich/20 to-transparent" />

      {/* Section header */}
      <div className="section-padding text-center mb-20 md:mb-32">
        <FadeIn>
          <span className="eyebrow block mb-6">The Experience</span>
        </FadeIn>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-display-xl font-light text-cream"
        >
          A Day in{' '}
          <span className="italic font-normal text-gold-gradient">KAYY</span>
        </motion.h2>
        <FadeIn delay={0.4} className="mt-6 max-w-xl mx-auto">
          <p className="font-body text-editorial text-cream/40">
            Each blend is designed for a distinct moment in the rhythm of your day — 
            morning clarity, afternoon pause, evening warmth.
          </p>
        </FadeIn>
      </div>

      {/* Experience rows */}
      <div className="space-y-0">
        {experiences.map((exp, index) => (
          <ExperienceRow key={exp.id} experience={exp} index={index} />
        ))}
      </div>
    </section>
  )
}

function ExperienceRow({
  experience,
  index,
}: {
  experience: (typeof experiences)[0]
  index: number
}) {
  const rowRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(rowRef, { once: true, amount: 0.25 })

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  const isLeft = experience.position === 'left'

  return (
    <div
      ref={rowRef}
      className={`grid grid-cols-1 md:grid-cols-2 min-h-[60vh] md:min-h-[80vh] border-t border-gold-rich/8`}
    >
      {/* Image col */}
      <div
        className={`relative overflow-hidden parallax-container ${isLeft ? 'md:order-1' : 'md:order-2'} aspect-square md:aspect-auto`}
      >
        <motion.div className="absolute inset-0" style={{ y: imageY }}>
          <Image
            src={experience.image}
            alt={experience.heading}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center scale-110"
          />
        </motion.div>

        {/* Image overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(${isLeft ? '270deg' : '90deg'}, rgba(8,10,7,0.7) 0%, rgba(8,10,7,0.1) 50%, transparent 100%)`,
          }}
        />

        {/* Time label on image */}
        <motion.div
          initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`absolute bottom-8 ${isLeft ? 'right-8' : 'left-8'} z-10`}
        >
          <span
            className="font-display text-3xl md:text-5xl font-extralight opacity-30"
            style={{ color: experience.accent }}
          >
            {experience.label}
          </span>
        </motion.div>
      </div>

      {/* Text col */}
      <div
        className={`flex flex-col justify-center section-padding py-16 md:py-0 ${isLeft ? 'md:order-2' : 'md:order-1'}`}
        style={{
          background: `linear-gradient(${isLeft ? '90deg' : '270deg'}, rgba(8,10,7,1) 60%, rgba(8,10,7,0.95) 100%)`,
        }}
      >
        <div className="max-w-md mx-auto md:mx-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-4 mb-8"
          >
            <div
              className="w-8 h-px"
              style={{ backgroundColor: `${experience.accent}60` }}
            />
            <span className="eyebrow text-[0.62rem]" style={{ color: `${experience.accent}90` }}>
              {experience.label}
            </span>
          </motion.div>

          <div className="overflow-hidden mb-6">
            <motion.h3
              initial={{ y: '110%' }}
              animate={isInView ? { y: '0%' } : {}}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-display-md font-light text-cream leading-tight"
            >
              {experience.heading}
            </motion.h3>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-editorial text-cream/50 leading-relaxed mb-8"
          >
            {experience.body}
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ x: 6 }}
            className="flex items-center gap-3 font-sans text-[0.65rem] tracking-[0.2em] uppercase transition-colors duration-300"
            style={{ color: `${experience.accent}` }}
          >
            Explore This Blend
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
              <path d="M0 4H13M10 1L13 4L10 7" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round"/>
            </svg>
          </motion.button>
        </div>
      </div>
    </div>
  )
}
