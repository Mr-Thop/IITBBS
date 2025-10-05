"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import Image from "next/image"
import { RippleButton } from "@/components/ripple-button"
import { ExternalLink, Github } from "lucide-react"

interface ProjectModalProps {
  isOpen: boolean
  onClose: () => void
  project: {
    title: string
    category: string
    image: string
    description: string
    fullDescription?: string
    technologies?: string[]
    liveUrl?: string
    githubUrl?: string
  }
}

export function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-[#1C3B57] border-[#496D89]">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-white">{project.title}</DialogTitle>
          <p className="text-[#D8C7BE] uppercase tracking-wider text-sm">{project.category}</p>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
          </div>

          <div className="space-y-4">
            <p className="text-[#D8C7BE] text-lg leading-relaxed">{project.fullDescription || project.description}</p>

            {project.technologies && (
              <div>
                <h3 className="text-white font-semibold mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="px-4 py-2 bg-[#496D89] text-[#D8C7BE] rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4 pt-4">
              {project.liveUrl && (
                <RippleButton
                  className="bg-[#D8C7BE] text-[#1C3B57] hover:bg-[#D8C7BE]/90"
                  onClick={() => window.open(project.liveUrl, "_blank")}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Live
                </RippleButton>
              )}
              {project.githubUrl && (
                <RippleButton
                  variant="outline"
                  className="border-[#D8C7BE] text-[#D8C7BE] hover:bg-[#D8C7BE] hover:text-[#1C3B57]"
                  onClick={() => window.open(project.githubUrl, "_blank")}
                >
                  <Github className="w-4 h-4 mr-2" />
                  View Code
                </RippleButton>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
