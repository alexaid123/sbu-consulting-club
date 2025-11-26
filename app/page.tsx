import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { PresidentMessage } from "@/components/president-message"
import { ServicesSection } from "@/components/services-section"
import { CtaSection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <PresidentMessage />
        <ServicesSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
