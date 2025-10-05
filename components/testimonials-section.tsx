"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useInView } from "@/hooks/use-in-view"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { RippleButton } from "@/components/ripple-button"

export function TestimonialsSection() {
  const { ref, isInView } = useInView()
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart",
      content:
        "Exceptional work! The attention to detail and creative approach exceeded our expectations. Highly recommended.",
      avatar: "/professional-woman-portrait.png",
    },
    {
      name: "Michael Chen",
      role: "Founder, DesignCo",
      content:
        "A true professional who delivers on time and on budget. The final product was exactly what we envisioned.",
      avatar: "/professional-man-portrait.png",
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director, BrandHub",
      content:
        "Outstanding creativity and technical skills. Our new website has significantly improved user engagement.",
      avatar: "/professional-woman-smiling.png",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [testimonials.length])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section className="py-24 px-4 bg-white relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-5">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/customer-section-HxRPrAlmVTrgF73hxiHAC7otd7W9Tl.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C3B57] mb-4 text-balance">Client Testimonials</h2>
          <p className="text-lg text-[#496D89] max-w-2xl mx-auto text-balance">
            What clients say about working together
          </p>
        </div>

        <div className="relative">
          <Card className={`border-[#496D89]/20 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}>
            <CardContent className="p-12">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-[#D8C7BE] mx-auto mb-6 overflow-hidden">
                  <img
                    src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xl text-[#2E5470] mb-6 italic text-balance">
                  "{testimonials[currentIndex].content}"
                </p>
                <h4 className="text-lg font-bold text-[#1C3B57]">{testimonials[currentIndex].name}</h4>
                <p className="text-[#496D89]">{testimonials[currentIndex].role}</p>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center gap-4 mt-8">
            <RippleButton
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="border-[#496D89] text-[#496D89] hover:bg-[#496D89] hover:text-white bg-transparent"
            >
              <ChevronLeft className="w-5 h-5" />
            </RippleButton>
            <RippleButton
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="border-[#496D89] text-[#496D89] hover:bg-[#496D89] hover:text-white bg-transparent"
            >
              <ChevronRight className="w-5 h-5" />
            </RippleButton>
          </div>

          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-[#1C3B57] w-8" : "bg-[#496D89]/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
