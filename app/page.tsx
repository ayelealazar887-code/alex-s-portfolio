import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { EngineeringFocusSection } from "@/components/EngineeringFocusSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TechMarquee } from "@/components/TechMarquee";

export default function Home() {
  return (
    <MotionProvider>
      <div className="min-h-screen overflow-x-clip bg-[#08090D] text-white">
        <Navbar />
        <main>
          <HeroSection />
          <TechMarquee />
          <AboutSection />
          <ProjectsSection />
          <EngineeringFocusSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
