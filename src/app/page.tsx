// app/page.tsx
import Hero from "@/components/Hero";
import About from "@/components/About";
import CompaniesSection from "@/components/CompaniesSection";
import ProjectsSection from "@/components/ProjectsSection";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import { Analytics } from "@vercel/analytics/next";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0c0e] text-[#e6edf3] pt-16">
      <Analytics />
      <div id="inicio" className="scroll-mt-16">
        <Hero />
      </div>
      <div id="sobre-mi" className="scroll-mt-16">
        <About />
      </div>
      <div id="empresas" className="scroll-mt-16">
        <CompaniesSection />
      </div>
      <div id="proyectos" className="scroll-mt-16">
        <ProjectsSection />
      </div>
      <div id="habilidades" className="scroll-mt-16">
        <Skills />
      </div>
      <div id="contacto" className="scroll-mt-16">
        <Contact />
      </div>
    </main>
  );
}
