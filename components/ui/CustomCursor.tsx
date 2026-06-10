'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const [isHovering, setIsHovering] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  const x = useSpring(cursorX, { damping: 28, stiffness: 300, mass: 0.5 })
  const y = useSpring(cursorY, { damping: 28, stiffness: 300, mass: 0.5 })
  const trailX = useSpring(cursorX, { damping: 45, stiffness: 150, mass: 0.8 })
  const trailY = useSpring(cursorY, { damping: 45, stiffness: 150, mass: 0.8 })

  useEffect(() => {
    setIsMounted(true)

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 6)
      cursorY.set(e.clientY - 6)
    }

    const handleHoverStart = () => setIsHovering(true)
    const handleHoverEnd = () => setIsHovering(false)

    window.addEventListener('mousemove', moveCursor)

    const interactables = document.querySelectorAll('a, button, [data-cursor="hover"]')
    interactables.forEach(el => {
      el.addEventListener('mouseenter', handleHoverStart)
      el.addEventListener('mouseleave', handleHoverEnd)
    })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
    }
  }, [cursorX, cursorY])

  if (!isMounted) return null

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="custom-cursor fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{ x, y }}
      >
        <motion.div
          animate={{
            scale: isHovering ? 0 : 1,
            opacity: isHovering ? 0 : 1,
          }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="w-3 h-3 rounded-full bg-gold-rich"
        />
      </motion.div>

      {/* Trail ring */}
      <motion.div
        className="custom-cursor fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-14px',
          translateY: '-14px',
        }}
      >
        <motion.div
          animate={{
            scale: isHovering ? 2.5 : 1,
            opacity: isHovering ? 0.6 : 0.35,
            borderColor: isHovering ? 'rgba(201, 168, 76, 0.8)' : 'rgba(201, 168, 76, 0.4)',
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="w-8 h-8 rounded-full border border-gold-rich/40"
        />
      </motion.div>
    </>
  )
}