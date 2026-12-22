"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Bio() {
  return (
    <section className="relative isolate flex min-h-[85vh] w-full items-center overflow-hidden bg-[#0a0c0e] py-20 px-4 sm:px-6">
      {/* Imagen de fondo con velo oscuro */}
      <Image
        src="/images/bio.webp"
        alt="Retrato de Jair Olmos"
        fill
        priority
        quality={80}
        sizes="100vw"
        className="object-cover object-top opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c0e]/75 via-[#0a0c0e]/70 to-[#0a0c0e]" />

      {/* Contenedor terminal */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto w-full max-w-4xl"
      >
        <div className="term-window overflow-hidden bg-[#101317]/90 backdrop-blur-md">
          <div className="term-bar flex items-center justify-between px-4 py-3 font-mono text-xs text-[#9aa7b8]">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-amber-400/70" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
              <span className="ml-2">jair@olmos: ~/about — cat bio.md</span>
            </div>
            <span className="text-[#647282] hidden sm:inline">Cloud • Data • IA</span>
          </div>

          <div className="p-8 sm:p-12 text-left">
            <p className="font-mono text-xs text-emerald-400 tracking-wider uppercase">
              $ whoami --personal
            </p>

            <h1 className="mt-3 font-mono text-4xl sm:text-5xl font-bold tracking-tight text-[#e6edf3]">
              Jair Olmos
              <span className="term-cursor ml-2" aria-hidden />
            </h1>

            <div className="mt-6 space-y-5 text-base sm:text-lg leading-relaxed text-[#cbd5e1]">
              <p>
                Soy <strong className="text-[#e6edf3]">ingeniero en computación</strong>{" "}
                que cree firmemente en el poder de la información para transformar
                negocios y experiencias. Experimento a diario con IA generativa,
                arquitecturas limpias y visualizaciones interactivas con un solo
                objetivo:{" "}
                <em className="text-emerald-300 not-italic">
                  convertir ideas complejas en soluciones claras
                </em>
                .
              </p>

              <p>
                Fuera del teclado soy miembro activo de los grupos tech de la Ciudad de
                México{" "}
                <strong className="font-mono text-amber-300">
                  Ajolotes en la Nube
                </strong>
                , entreno pesas como coach certificado y promuevo valores deportivos
                desde la dirección de la filial{" "}
                <strong className="font-mono text-sky-300">
                  Cañoneros — Mazatlán FC
                </strong>
                .
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs sm:text-sm">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md bg-emerald-400 px-6 py-2.5 font-semibold text-[#0a0c0e] hover:bg-emerald-300 transition-colors"
              >
                ./conectar.sh
              </a>
              <a
                href="#comunidad"
                className="inline-flex items-center gap-2 rounded-md border border-[#323c47] bg-[#161b22] px-5 py-2.5 text-[#cbd5e1] hover:border-emerald-400/50 hover:text-emerald-300 transition-colors"
              >
                ls ./secciones ↓
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
