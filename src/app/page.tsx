import AboutSection from "@/components/aboutsection";
import ContactSection from "@/components/contactsection";
import HeroSection from "@/components/herosection";
import ProjectsSection from "@/components/projectsection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}