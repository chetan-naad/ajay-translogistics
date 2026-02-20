import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { ServicesOverview } from "@/components/home/services-overview"
import { TechHighlight } from "@/components/home/tech-highlight"
import { ClientMarquee } from "@/components/home/client-marquee"
import { CTASection } from "@/components/home/cta-section"
import { HowItWorks } from "@/components/home/how-it-works"
import { WhatsAppFAB } from "@/components/whatsapp-fab"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesOverview />
        <HowItWorks />
        <TechHighlight />
        <ClientMarquee />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}
