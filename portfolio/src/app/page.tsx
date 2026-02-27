import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { SectionDivider } from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navigation />
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider accent="#8b5cf6" />
      <Skills />
      <SectionDivider accent="#06b6d4" />
      <Experience />
      <SectionDivider accent="#f59e0b" />
      <Projects />
      <SectionDivider />
      <Contact />
      <Footer />
    </main>
  );
}
