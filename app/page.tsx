import { HeroSection } from "@/components/hero-section"
import { ParticleBackground } from "@/components/particle-background"
import { Navbar } from "@/components/navbar"
import { AboutSection } from "@/components/about-section"
import { ExperienceTimeline } from "@/components/experience-timeline"
import { ProjectsShowcase } from "@/components/projects-showcase"
import { SkillsArsenal } from "@/components/skills-arsenal"
import { TerminalContact } from "@/components/terminal-contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-black">
      <ParticleBackground />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ExperienceTimeline />
      <ProjectsShowcase />
      <SkillsArsenal />
      <TerminalContact />
      <Footer />
    </main>
  )
}
