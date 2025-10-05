"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useInView } from "@/hooks/use-in-view"
import { useState } from "react"

export function ContactSection() {
  const { ref, isInView } = useInView()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section className="relative py-24 px-4 bg-[#2E5470] overflow-hidden" ref={ref}>
      {/* Parallax background effect placeholder */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1C3B57] via-transparent to-[#496D89]" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">Get In Touch</h2>
          <p className="text-lg text-[#D8C7BE] text-balance">Let's create something amazing together</p>
        </div>

        <form onSubmit={handleSubmit} className={`space-y-6 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}>
          <div>
            <Input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-white/10 border-[#D8C7BE]/30 text-white placeholder:text-[#D8C7BE]/60 focus:border-[#D8C7BE]"
              required
            />
          </div>
          <div>
            <Input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-white/10 border-[#D8C7BE]/30 text-white placeholder:text-[#D8C7BE]/60 focus:border-[#D8C7BE]"
              required
            />
          </div>
          <div>
            <Textarea
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="bg-white/10 border-[#D8C7BE]/30 text-white placeholder:text-[#D8C7BE]/60 focus:border-[#D8C7BE] min-h-[150px]"
              required
            />
          </div>
          <Button
            type="submit"
            size="lg"
            className="w-full ripple-button bg-[#D8C7BE] text-[#1C3B57] hover:bg-[#D8C7BE]/90 text-lg"
          >
            Send Message
          </Button>
        </form>

        <div className="mt-12 text-center text-[#D8C7BE]">
          <p className="mb-2">Or reach out directly:</p>
          <a href="mailto:hello@portfolio.com" className="text-white hover:text-[#D8C7BE] transition-colors">
            hello@portfolio.com
          </a>
        </div>
      </div>
    </section>
  )
}
