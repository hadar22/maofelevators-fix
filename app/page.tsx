import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { BenefitsSection } from "@/components/benefits-section";
import { ServicesSection } from "@/components/services-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { DownloadsSection } from "@/components/downloads-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen">
      <Navbar />
      <HeroSection />
      <BenefitsSection />
      <ServicesSection />
      <TestimonialsSection />
      <DownloadsSection/>
      <Footer />
    </main>
  );
}
