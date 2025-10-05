"use client"

import { RippleButton } from "@/components/ripple-button"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const scrollToWork = () => {
    document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background video with overlay */}
      <div className="absolute inset-0 z-0">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ripple%20effect-uS8QUNwf86uhuE4WUoje66aNNHIzF7.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#1C3B57]/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in-up text-balance">
          Creative Portfolio
        </h1>
        <p className="text-xl md:text-2xl text-[#D8C7BE] mb-8 animate-fade-in-up [animation-delay:200ms] text-balance">
          Crafting beautiful digital experiences with modern design
        </p>
        <RippleButton
          onClick={scrollToWork}
          size="lg"
          className="bg-[#D8C7BE] text-[#1C3B57] hover:bg-[#D8C7BE]/90 text-lg px-8 py-6 animate-fade-in-up [animation-delay:400ms]"
        >
          View My Work
        </RippleButton>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
        <ChevronDown className="w-8 h-8 text-[#D8C7BE]" />
      </div>
    </section>
  )
}
