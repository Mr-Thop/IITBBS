"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useInView } from "@/hooks/use-in-view"

export function AboutSection() {
  const { ref, isInView } = useInView()

  const cards = [
    {
      title: "Design",
      description: "Creating beautiful, user-centered designs that tell your story",
      icon: "🎨",
    },
    {
      title: "Development",
      description: "Building responsive, performant web applications with modern tech",
      icon: "💻",
    },
    {
      title: "Strategy",
      description: "Crafting digital strategies that drive results and engagement",
      icon: "🎯",
    },
  ]

  return (
    <section className="py-24 px-4 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C3B57] mb-4 text-balance">About Me</h2>
          <p className="text-lg text-[#496D89] max-w-2xl mx-auto text-balance">
            I'm a creative professional passionate about bringing ideas to life through design and technology
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <Card
              key={index}
              className={`border-[#496D89]/20 hover:border-[#496D89] transition-all duration-300 hover:shadow-lg hover:-translate-y-2 ${
                isInView ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-8 text-center">
                <div className="text-5xl mb-4">{card.icon}</div>
                <h3 className="text-2xl font-bold text-[#1C3B57] mb-3">{card.title}</h3>
                <p className="text-[#496D89] text-balance">{card.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
