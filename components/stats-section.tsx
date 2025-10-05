"use client"

import { useInView } from "@/hooks/use-in-view"
import { useEffect, useState } from "react"
import { TrendingUp, Users, Award, Briefcase } from "lucide-react"

export function StatsSection() {
  const { ref, isInView } = useInView()

  const stats = [
    { label: "Projects Completed", value: 150, suffix: "+", icon: Briefcase },
    { label: "Happy Clients", value: 98, suffix: "%", icon: Users },
    { label: "Years Experience", value: 8, suffix: "+", icon: TrendingUp },
    { label: "Awards Won", value: 24, suffix: "", icon: Award },
  ]

  return (
    <section className="py-24 px-4 bg-[#D8C7BE] relative overflow-hidden" ref={ref}>
      {/* Animated graph background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1000 400" preserveAspectRatio="none">
          <path
            d="M0,200 Q250,100 500,150 T1000,200"
            fill="none"
            stroke="#1C3B57"
            strokeWidth="3"
            className="animate-pulse"
          />
          <path
            d="M0,250 Q250,150 500,200 T1000,250"
            fill="none"
            stroke="#2E5470"
            strokeWidth="3"
            className="animate-pulse [animation-delay:0.5s]"
          />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C3B57] mb-4 text-balance">By The Numbers</h2>
          <p className="text-lg text-[#2E5470] max-w-2xl mx-auto text-balance">
            Delivering excellence through measurable results
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className={`text-center group ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 inline-block p-4 bg-[#1C3B57]/10 rounded-full group-hover:bg-[#1C3B57]/20 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-[#1C3B57]" />
                </div>
                <Counter end={stat.value} suffix={stat.suffix} isInView={isInView} />
                <p className="text-[#2E5470] font-medium mt-2">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Counter({
  end,
  suffix,
  isInView,
}: {
  end: number
  suffix: string
  isInView: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let start = 0
    const duration = 2000
    const increment = end / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [end, isInView])

  return (
    <div className="text-5xl md:text-6xl font-bold text-[#1C3B57]">
      {count}
      {suffix}
    </div>
  )
}
