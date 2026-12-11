import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { WorkSection } from "@/components/work-section"
import { CapabilitiesSection } from "@/components/capabilities-section"
import { ExperienceSection } from "@/components/experience-section"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WorkSection />
        <CapabilitiesSection />
        <ExperienceSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  )
}
