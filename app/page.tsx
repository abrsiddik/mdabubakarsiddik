import { SiteChrome } from "@/components/layout/SiteChrome";
import { AboutSection } from "@/sections/AboutSection";
import { AcademicTreeSection } from "@/sections/AcademicTreeSection";
import { ContactSection } from "@/sections/ContactSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { FeaturedProjectsSection } from "@/sections/FeaturedProjectsSection";
import { FooterSection } from "@/sections/FooterSection";
import { HeroSection } from "@/sections/HeroSection";
import { JourneySection } from "@/sections/JourneySection";
import { SkillsSection } from "@/sections/SkillsSection";

export default function HomePage() {
  return (
    <SiteChrome>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <FeaturedProjectsSection />
      <JourneySection />
      <AcademicTreeSection />
      <ExperienceSection />
      <ContactSection />
      <FooterSection />
    </SiteChrome>
  );
}
