"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useInView } from "@/hooks/use-in-view"
import { Code, Palette, Rocket, Zap, Globe, Shield } from "lucide-react"

export function FeaturesSection() {
  const { ref, isInView } = useInView()

  const features = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, scalable code following best practices",
    },
    {
      icon: Palette,
      title: "Modern Design",
      description: "Creating stunning interfaces with attention to detail",
    },
    {
      icon: Rocket,
      title: "Fast Performance",
      description: "Optimized for speed and seamless user experience",
    },
    {
      icon: Zap,
      title: "Quick Delivery",
      description: "Efficient workflow ensuring timely project completion",
    },
    {
      icon: Globe,
      title: "Responsive",
      description: "Perfect experience across all devices and screen sizes",
    },
    {
      icon: Shield,
      title: "Secure",
      description: "Built with security and data protection in mind",
    },
  ]

  return (
    <section className="py-24 px-4 bg-[#2E5470] relative overflow-hidden" ref={ref}>
      {/* Floating geometric shapes */}
      <div className="absolute top-10 left-10 w-20 h-20 border-4 border-[#D8C7BE]/20 rotate-45 animate-float" />
      <div className="absolute bottom-20 right-20 w-16 h-16 border-4 border-[#496D89]/30 rounded-full animate-float [animation-delay:1s]" />
      <div className="absolute top-1/2 right-10 w-12 h-12 bg-[#D8C7BE]/10 rotate-12 animate-float [animation-delay:0.5s]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">Features & Services</h2>
          <p className="text-lg text-[#D8C7BE] max-w-2xl mx-auto text-balance">
            Comprehensive solutions tailored to bring your vision to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className={`group border-[#496D89] bg-[#1C3B57] hover:bg-[#496D89] transition-all duration-500 hover:shadow-2xl hover:shadow-[#D8C7BE]/20 hover:-translate-y-2 hover:scale-105 ${
                  isInView ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="mb-4 inline-block p-4 bg-[#D8C7BE]/10 rounded-lg group-hover:bg-[#D8C7BE]/20 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-[#D8C7BE]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-[#D8C7BE]/80 text-balance">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
