"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FaDumbbell, FaHeartbeat, FaRunning } from "react-icons/fa";
import { FiCheckCircle } from "react-icons/fi";

const IMG_SIZES = "(min-width:1024px) 256px, (min-width:640px) 224px, 176px";
const photos = [
  "/images/fitness/hero-1.webp",
  "/images/fitness/hero-2.webp",
  "/images/fitness/hero-3.webp",
];

type CardPos = {
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  rotate: number;
};

const LAYOUTS: CardPos[] = [
  { top: "4%", left: "6%", rotate: -5 },
  { top: "22%", left: "46%", rotate: 5 },
  { bottom: "2%", left: "24%", rotate: 2 },
];

export default function LifeFitness() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden border-t border-[#232a32] bg-[#0a0c0e] py-20 lg:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 font-mono text-xs sm:text-sm text-[#9aa7b8]">
          <span className="text-emerald-400">jair@olmos</span>
          <span className="text-[#647282]">:</span>
          <span className="text-sky-400">~/about</span>
          <span className="text-[#647282]">$ </span>
          <span className="text-[#e6edf3]">./life-and-fitness.sh</span>
        </p>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Columna izquierda: Collage fotográfico */}
          <div className="relative h-[500px] sm:h-[560px] lg:h-[600px] lg:order-1">
            {photos.slice(0, 3).map((src, i) => {
              const pos = LAYOUTS[i] ?? { top: "10%", left: "10%", rotate: 0 };

              return (
                <motion.div
                  key={src}
                  className="absolute drop-shadow-2xl"
                  style={{
                    top: pos.top,
                    left: pos.left,
                    right: pos.right,
                    bottom: pos.bottom,
                  }}
                  initial={{ rotate: pos.rotate }}
                  whileHover={{ scale: 1.04, rotate: 0, zIndex: 20 }}
                  animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
                  transition={
                    prefersReduced
                      ? undefined
                      : {
                          duration: 7 + i,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.4,
                        }
                  }
                >
                  <div className="relative h-56 w-44 sm:h-72 sm:w-56 lg:h-80 lg:w-64 rounded-xl overflow-hidden border border-[#323c47] bg-[#101317]">
                    <Image
                      src={src}
                      alt="Entrenamiento y estilo de vida"
                      fill
                      sizes={IMG_SIZES}
                      quality={80}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Columna derecha: Tarjeta terminal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-full lg:order-2"
          >
            <div className="term-window overflow-hidden">
              <div className="term-bar flex items-center justify-between px-4 py-2.5 font-mono text-xs text-[#647282]">
                <span>training-log.md</span>
                <span className="text-emerald-400">CERTIFIED_COACH</span>
              </div>

              <div className="p-6 sm:p-8 lg:p-10">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-14 w-14 shrink-0 rounded-lg border border-[#323c47] bg-[#161b22] p-3 flex items-center justify-center">
                    <FaDumbbell className="h-full w-full text-emerald-400" />
                  </div>
                  <div>
                    <span className="block font-mono text-xs tracking-wider uppercase text-amber-400">
                      Entrenador Certificado
                    </span>
                    <h2 className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#e6edf3]">
                      Life &amp; Fitness
                    </h2>
                  </div>
                </div>

                {/* Copy */}
                <p className="text-sm sm:text-base text-[#9aa7b8] leading-relaxed">
                  Soy{" "}
                  <a
                    href="/CertificadoEntrenador.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono underline decoration-emerald-400/70 underline-offset-4 font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                  >
                    entrenador certificado
                  </a>{" "}
                  y el gym es mi lugar seguro. Entreno con mi mejor amigo; la
                  disciplina del{" "}
                  <em className="text-[#e6edf3]">strength &amp; hypertrophy</em> guía
                  cómo enfrento los retos de desarrollo:{" "}
                  <strong className="text-[#e6edf3]">
                    constancia, técnica y mejora continua
                  </strong>
                  .
                </p>

                {/* Métricas */}
                <div className="mt-7 grid grid-cols-3 divide-x divide-[#232a32] rounded-lg border border-[#232a32] bg-[#0b0e11] py-4 text-center font-mono">
                  {[
                    { value: "3x", label: "sesiones/sem" },
                    { value: "2", label: "certificaciones" },
                    { value: "3+ años", label: "entrenando" },
                  ].map((s) => (
                    <div key={s.label} className="px-2">
                      <div className="text-xl sm:text-2xl font-bold text-emerald-400">
                        {s.value}
                      </div>
                      <div className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-wider text-[#647282]">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chips */}
                <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
                  {[
                    { Icon: FaDumbbell, label: "Fuerza" },
                    { Icon: FaHeartbeat, label: "Movilidad & Core" },
                    { Icon: FaRunning, label: "Acondicionamiento" },
                  ].map(({ Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-2 rounded-md border border-[#232a32] bg-[#0b0e11] px-3 py-1.5 text-[#cbd5e1]"
                    >
                      <Icon className="text-emerald-400" />
                      {label}
                    </span>
                  ))}
                </div>

                {/* Bullets */}
                <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-[#cbd5e1]">
                  {[
                    "Programación con enfoque en técnica y progresión",
                    "Rutinas personalizadas por objetivos",
                    "Hábitos sostenibles de sueño y nutrición",
                    "Acompañamiento 1:1 y registro de progreso",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <FiCheckCircle className="mt-0.5 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
