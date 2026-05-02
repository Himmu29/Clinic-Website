import { HeroSection } from "@/components/HeroSection";
import { TrustIndicators } from "@/components/TrustIndicators";
import { AboutPreview } from "@/components/AboutPreview";
import { ServicesPreview } from "@/components/ServicesPreview";
import { DoctorsSection } from "@/components/DoctorsSection";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-sky-100 selection:text-sky-900">
      <HeroSection />
      <TrustIndicators />
      <AboutPreview />
      <ServicesPreview />
      <DoctorsSection />
      <Testimonials />
      <AppointmentCTA />
    </main>
  );
}
