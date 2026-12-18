import Hero from "@/components/home/Hero";
import Showreel from "@/components/home/Showreel";
import SelectedWork from "@/components/home/SelectedWork";
import PhotographyShowcase from "@/components/home/PhotographyShowcase";
import VideoProjectsShowcase from "@/components/home/VideoProjectsShowcase";
import WebProjectsShowcase from "@/components/home/WebProjectsShowcase";
import ServicesSection from "@/components/home/ServicesSection";
import AboutSection from "@/components/home/AboutSection";
import ContactSection from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <main className="flex-grow">
      {/* 1. Hero */}
      <Hero />

      {/* 2. Showreel */}
      <Showreel />

      {/* 3. Selected Work */}
      <SelectedWork />

      {/* 4. Photography */}
      <PhotographyShowcase />

      {/* 5. Video Projects */}
      <VideoProjectsShowcase />

      {/* 6. Website Projects */}
      <WebProjectsShowcase />

      {/* 7. Services */}
      <ServicesSection />

      {/* 8. Team */}
      <AboutSection />

      {/* 9. Contact */}
      <ContactSection />
    </main>
  );
}
