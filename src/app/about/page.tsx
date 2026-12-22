// src/app/about/page.tsx
import Bio from "./components/Bio";
import AwsUser from "./components/AwsUser";
import LifeFitness from "./components/LifeFitness";
import Canhonero from "./components/Canhoneros";
import Contact from "./components/SimpleContact";

export const metadata = {
  title: "jair@olmos:~/about$ | Sobre mí",
  description:
    "Conoce más sobre José Jair Medrano Olmos: comunidad AWS Ajolotes en la Nube, entrenador certificado Life & Fitness y filial Cañoneros Mazatlán FC.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0a0c0e] text-[#e6edf3] pt-16">
      <Bio />
      <AwsUser />
      <LifeFitness />
      <Canhonero />
      <Contact />
    </main>
  );
}
