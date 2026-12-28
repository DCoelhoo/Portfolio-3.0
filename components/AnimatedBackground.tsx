"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useEffect, useState, type CSSProperties } from "react"

/** Defines the properties of each animated particle. */
type Particle = {
  x: number
  y: number
  size: number
  delay: number
  duration: number
}

const PARTICLE_COUNT = 30

/**
 * AnimatedBackground Component
 *
 * Renders a smooth animated background composed of:
 * - A slowly drifting gradient with scroll parallax
 * - Floating cyan particles with subtle motion
 *
 * The looping motion runs as CSS transform and opacity animations (see
 * globals.css), so the browser can animate it without repainting the page.
 * Particles are generated after mounting to avoid hydration mismatches.
 */
export function AnimatedBackground() {
  const { scrollYProgress } = useScroll()

  // Gradient parallax movement (moves more intensely)
  const gradX = useTransform(scrollYProgress, [0, 1], [0, 140])
  const gradY = useTransform(scrollYProgress, [0, 1], [0, 220])

  // Particle parallax movement (moves more subtly)
  const layerX = useTransform(scrollYProgress, [0, 1], [0, 60])
  const layerY = useTransform(scrollYProgress, [0, 1], [0, 100])

  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    setParticles(
      Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 5,
        duration: 5 + Math.random() * 6,
      }))
    )
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Oversized so the parallax never exposes an edge */}
      <motion.div className="absolute -inset-[220px]" style={{ x: gradX, y: gradY }}>
        <div className="bg-gradient-drift" />
      </motion.div>

      {/* Floating particles layer with subtle parallax */}
      <motion.div className="absolute inset-0" style={{ x: layerX, y: layerY }}>
        {particles.map((p, i) => (
          <span
            key={i}
            className="bg-particle"
            style={
              {
                top: `${p.y}%`,
                left: `${p.x}%`,
                width: p.size,
                height: p.size,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
              } as CSSProperties
            }
          />
        ))}
      </motion.div>
    </div>
  )
}
