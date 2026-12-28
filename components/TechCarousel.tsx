"use client"

import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

/**
 * List of technologies displayed in the carousel.
 * Each entry includes the technology name, logo path, and official URL.
 */
const technologies = [
  { name: "TypeScript", logo: "/logos/typescript.svg", url: "https://www.typescriptlang.org/" },
  { name: "React", logo: "/logos/react.svg", url: "https://react.dev/" },
  { name: "Next.js", logo: "/logos/next.svg", url: "https://nextjs.org/" },
  { name: "JavaScript", logo: "/logos/javascript.svg", url: "https://developer.mozilla.org/docs/Web/JavaScript" },
  { name: "C#", logo: "/logos/csharp.svg", url: "https://dotnet.microsoft.com/en-us/languages/csharp" },
  { name: "PHP", logo: "/logos/php.svg", url: "https://www.php.net/" },
  { name: "Laravel", logo: "/logos/laravel.svg", url: "https://laravel.com/" },
  { name: "Angular", logo: "/logos/angular.svg", url: "https://angular.dev/" },
  { name: "Swift", logo: "/logos/swift.svg", url: "https://www.swift.org/" },
  { name: "Tailwind CSS", logo: "/logos/tailwindcss.svg", url: "https://tailwindcss.com/" },
  { name: "CSS3", logo: "/logos/css.svg", url: "https://developer.mozilla.org/docs/Web/CSS" },
  { name: "Supabase", logo: "/logos/supabase.svg", url: "https://supabase.com/" },
  { name: "PostgreSQL", logo: "/logos/postgresql.svg", url: "https://www.postgresql.org/" },
  { name: "SQL Server", logo: "/logos/sqlserver.svg", url: "https://www.microsoft.com/sql-server" },
  { name: "MySQL", logo: "/logos/mysql.svg", url: "https://www.mysql.com/" },
  { name: "Azure", logo: "/logos/azure.svg", url: "https://azure.microsoft.com/" },
  { name: "Cloudflare Workers", logo: "/logos/cloudflareworkers.svg", url: "https://workers.cloudflare.com/" },
  { name: "Stripe", logo: "/logos/stripe.svg", url: "https://stripe.com/" },
  { name: "Python", logo: "/logos/python.svg", url: "https://www.python.org/" },
  { name: "Git", logo: "/logos/git.svg", url: "https://git-scm.com/" },
]

/**
 * TechCarousel Component
 *
 * A smooth, infinitely looping horizontal carousel that showcases technologies.
 * - Auto-scrolls continuously
 * - Pauses when the user hovers over a card
 * - Each card links to the official technology website
 */
export default function TechCarousel() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  /** Base scrolling speed */
  const baseSpeed = 0.6
  let currentSpeed = baseSpeed
  let targetSpeed = baseSpeed

  /**
   * Handles the continuous scroll animation.
   * Uses requestAnimationFrame for smooth performance and creates an infinite loop effect.
   */
  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return

    const contentWidth = wrapper.scrollWidth / 2
    let x = 0
    let frameId: number

    const loop = () => {
      // Smooth interpolation: gradually accelerates or decelerates
      currentSpeed += (targetSpeed - currentSpeed) * 0.1

      x -= currentSpeed
      if (Math.abs(x) >= contentWidth) x = 0
      wrapper.style.transform = `translate3d(${x}px, 0, 0)`

      frameId = requestAnimationFrame(loop)
    }

    frameId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frameId)
  }, [])

  /**
   * Adjusts scrolling speed dynamically based on hover state.
   * When paused, the carousel smoothly slows down to a stop.
   */
  useEffect(() => {
    targetSpeed = paused ? 0 : baseSpeed
  }, [paused])

  return (
    <section className="w-full flex flex-col items-center py-32 overflow-hidden relative">
      {/* Section Title */}
      <h2 className="text-3xl font-semibold mb-12 text-cyan-400">Technologies</h2>

      {/* Carousel Wrapper */}
      <div className="relative w-full max-w-7xl px-8 overflow-hidden">
        <div
          ref={wrapperRef}
          className="flex gap-8 min-w-max will-change-transform transition-transform duration-200 ease-linear"
        >
          {[...technologies, ...technologies].map((tech, i) => (
            <motion.a
              key={i}
              href={tech.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              whileHover={{
                backgroundColor: "rgba(34,211,238,0.08)",
                borderColor: "rgba(34,211,238,0.5)",
                boxShadow: "0 0 12px rgba(34,211,238,0.25), inset 0 0 6px rgba(34,211,238,0.15)",
              }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="flex items-center gap-3 px-6 py-3 rounded-xl 
                         border border-white/10 bg-white/5 cursor-pointer 
                         transition-all duration-300"
            >
              {/* Logo */}
              <div className="relative w-7 h-7 opacity-80 group-hover:opacity-100 transition-all duration-300">
                <Image
                  src={tech.logo}
                  alt={tech.name}
                  fill
                  className="object-contain brightness-0 invert"
                />
              </div>

              {/* Label */}
              <span className="text-gray-300 group-hover:text-cyan-400 transition-colors text-sm font-medium">
                {tech.name}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}