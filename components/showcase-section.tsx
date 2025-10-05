"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useInView } from "@/hooks/use-in-view"
import Image from "next/image"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { RippleButton } from "@/components/ripple-button"
import { ProjectModal } from "@/components/project-modal"

export function ShowcaseSection() {
  const { ref, isInView } = useInView()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  const projects = [
    {
      title: "Project Alpha",
      category: "Web Design",
      image: "/modern-web-design-dashboard.jpg",
      description: "A modern web application with seamless user experience",
      fullDescription:
        "A comprehensive web application featuring advanced user authentication, real-time data synchronization, and an intuitive dashboard interface. Built with performance and scalability in mind.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "Project Beta",
      category: "Brand Identity",
      image: "/brand-identity-design-system.png",
      description: "Complete brand identity system for a tech startup",
      fullDescription:
        "A cohesive brand identity system including logo design, color palette, typography, and brand guidelines. Created to establish a strong, memorable presence in the tech industry.",
      technologies: ["Figma", "Adobe Illustrator", "Brand Strategy"],
      liveUrl: "https://example.com",
    },
    {
      title: "Project Gamma",
      category: "Mobile App",
      image: "/mobile-app-interface.png",
      description: "Intuitive mobile app design for iOS and Android",
      fullDescription:
        "A cross-platform mobile application with a focus on user experience and accessibility. Features include offline functionality, push notifications, and seamless cloud synchronization.",
      technologies: ["React Native", "Firebase", "Redux", "Native APIs"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "Project Delta",
      category: "UI/UX Design",
      image: "/data-visualization-dashboard.png",
      description: "Dashboard interface with advanced data visualization",
      fullDescription:
        "An enterprise-grade dashboard featuring interactive charts, real-time analytics, and customizable widgets. Designed to help teams make data-driven decisions efficiently.",
      technologies: ["Vue.js", "D3.js", "Chart.js", "WebSockets"],
      liveUrl: "https://example.com",
    },
  ]

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  return (
    <>
      <section id="showcase" className="py-24 px-4 bg-[#1C3B57] relative overflow-hidden" ref={ref}>
        <div className="absolute inset-0 opacity-5">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/caraousel%20switch-yw9s6dkG8jvoS8a9xUTuCwRQHPfHyz.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">Featured Work</h2>
            <p className="text-lg text-[#D8C7BE] max-w-2xl mx-auto text-balance">
              A selection of projects that showcase creativity and technical excellence
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {projects.map((project, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <Card
                      className={`group overflow-hidden border-[#496D89] bg-[#2E5470] hover:bg-[#496D89] transition-all duration-300 cursor-pointer ${
                        isInView ? "animate-fade-in-up" : "opacity-0"
                      }`}
                      onClick={() => setSelectedProject(index)}
                    >
                      <CardContent className="p-0">
                        <div className="relative h-96 overflow-hidden">
                          <Image
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#1C3B57] to-transparent opacity-60" />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="px-6 py-3 bg-[#D8C7BE] text-[#1C3B57] font-semibold rounded-lg">
                              View Details
                            </span>
                          </div>
                        </div>
                        <div className="p-8">
                          <p className="text-[#D8C7BE] text-sm mb-2 uppercase tracking-wider">{project.category}</p>
                          <h3 className="text-3xl font-bold text-white mb-3">{project.title}</h3>
                          <p className="text-[#D8C7BE]/80">{project.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <RippleButton
                variant="outline"
                size="icon"
                onClick={goToPrevious}
                className="border-[#D8C7BE] text-[#D8C7BE] hover:bg-[#D8C7BE] hover:text-[#1C3B57] bg-transparent"
              >
                <ChevronLeft className="w-5 h-5" />
              </RippleButton>
              <RippleButton
                variant="outline"
                size="icon"
                onClick={goToNext}
                className="border-[#D8C7BE] text-[#D8C7BE] hover:bg-[#D8C7BE] hover:text-[#1C3B57] bg-transparent"
              >
                <ChevronRight className="w-5 h-5" />
              </RippleButton>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? "bg-[#D8C7BE] w-8" : "bg-[#D8C7BE]/30 w-2"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {selectedProject !== null && (
        <ProjectModal
          isOpen={selectedProject !== null}
          onClose={() => setSelectedProject(null)}
          project={projects[selectedProject]}
        />
      )}
    </>
  )
}
