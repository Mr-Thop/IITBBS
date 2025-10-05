import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { FeaturesSection } from "@/components/features-section"
import { ShowcaseSection } from "@/components/showcase-section"
import { ParallaxSection } from "@/components/parallax-section"
import { StatsSection } from "@/components/stats-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactSection } from "@/components/contact-section"
import { Loader } from "@/components/loader"

export default function Home() {
  return (
    <>
      <Loader />
      <main className="min-h-screen">
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <ShowcaseSection />
        <ParallaxSection />
        <StatsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
    </>
  )
}
