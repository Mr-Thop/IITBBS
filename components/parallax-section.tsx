"use client"

import { useEffect, useState } from "react"

export function ParallaxSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative h-[60vh] overflow-hidden bg-[#1C3B57]">
      {/* Parallax background layers */}
      <div
        className="absolute inset-0 bg-[#2E5470]"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`,
        }}
      >
        <div className="text-center px-4">
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
            Let's Create Something Amazing
          </h2>
          <p className="text-xl md:text-2xl text-[#D8C7BE] text-balance">
            Transform your ideas into reality with cutting-edge design
          </p>
        </div>
      </div>

      {/* Floating geometric shapes with parallax */}
      <div
        className="absolute top-20 left-20 w-32 h-32 border-4 border-[#D8C7BE]/30 rotate-45"
        style={{
          transform: `translateY(${scrollY * 0.2}px) rotate(45deg)`,
        }}
      />
      <div
        className="absolute bottom-20 right-20 w-24 h-24 bg-[#496D89]/20 rounded-full"
        style={{
          transform: `translateY(${scrollY * 0.4}px)`,
        }}
      />
    </section>
  )
}
