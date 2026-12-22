"use client";

import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FaFutbol, FaUsers, FaTrophy, FaHandshake } from "react-icons/fa";
import { useEffect, useState } from "react";

const IMAGES = 3;
const INTERVAL_MS = 4800;
const GALLERY = Array.from(
  { length: IMAGES },
  (_, i) => `/images/canoneros/${i + 1}.webp`
);
const PHOTO_SIZES = "(min-width:1024px) 42vw, 90vw";

const stats = [
  { icon: FaUsers, value: "300+", label: "jugadores" },
  { icon: FaTrophy, value: "12", label: "torneos" },
  { icon: FaHandshake, value: "20+", label: "alianzas" },
  { icon: FaFutbol, value: "100+", label: "partidos" },
];

const timeline = [
  {
    id: "2024-init",
    year: "2024",
    hash: "a1c09e",
    text: "Inicio como embajador y enlace con la comunidad.",
  },
  {
    id: "2025-clinics",
    year: "2025",
    hash: "b4f12a",
    text: "Clínicas abiertas y tryouts regionales.",
  },
  {
    id: "2025-scouting",
    year: "2025",
    hash: "c9e30d",
    text: "Programa de visorías.",
  },
  {
    id: "2025-scale",
    year: "2025",
    hash: "e7d81f",
    text: "Expansión de categorías y staff técnico.",
  },
];

export default function Canhoneros() {
  const [idx, setIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const id = setInterval(
      () => setIdx((i) => (i + 1) % GALLERY.length),
      INTERVAL_MS
    );
    return () => clearInterval(id);
  }, [prefersReduced]);

  return (
    <section className="relative isolate overflow-hidden border-t border-[#232a32] bg-[#0a0c0e] py-20 lg:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 font-mono text-xs sm:text-sm text-[#9aa7b8]">
          <span className="text-emerald-400">jair@olmos</span>
          <span className="text-[#647282]">:</span>
          <span className="text-sky-400">~/about</span>
          <span className="text-[#647282]">$ </span>
          <span className="text-[#e6edf3]">./canoneros-mazatlan-fc.sh</span>
        </p>

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
          {/* Columna izquierda */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="term-window overflow-hidden">
              <div className="term-bar flex items-center justify-between px-4 py-2.5 font-mono text-xs text-[#647282]">
                <span>club-filial.json</span>
                <span className="text-sky-400">EMBAJADOR_OFICIAL</span>
              </div>

              <div className="p-6 sm:p-8 lg:p-10">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-16 w-16 shrink-0 rounded-lg border border-[#323c47] bg-[#161b22] p-2">
                    <Image
                      src="/images/canoneros-logo.webp"
                      alt="Cañoneros • Mazatlán FC"
                      width={64}
                      height={64}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="block font-mono text-xs tracking-wider uppercase text-sky-400">
                      Embajador Oficial
                    </span>
                    <h2 className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#e6edf3]">
                      Cañoneros • Mazatlán FC
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#9aa7b8] leading-relaxed">
                  Soy <strong className="text-[#e6edf3]">embajador</strong> y miembro de
                  la <strong className="text-[#e6edf3]">mesa directiva</strong> de la
                  filial <em className="text-[#e6edf3]">Cañoneros</em>. Impulso
                  programas de formación, valores deportivos y vinculación con la
                  comunidad para crear experiencias que inspiran dentro y fuera de la
                  cancha.
                </p>

                {/* Stats */}
                <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
                  {stats.map(({ icon: Icon, value, label }) => (
                    <div
                      key={label}
                      className="rounded-lg border border-[#232a32] bg-[#0b0e11] px-3 py-4 text-center"
                    >
                      <Icon className="mx-auto text-lg mb-2 text-emerald-400" />
                      <div className="text-xl font-bold text-[#e6edf3]">{value}</div>
                      <div className="mt-0.5 text-[10px] uppercase tracking-wider text-[#647282]">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bullets */}
                <ul className="mt-7 grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#cbd5e1]">
                  <li>
                    <span className="text-emerald-400 font-mono mr-2">&gt;</span>
                    Organización de clínicas, visorías y tryouts.
                  </li>
                  <li>
                    <span className="text-emerald-400 font-mono mr-2">&gt;</span>
                    Acompañamiento a staff y coordinación de eventos.
                  </li>
                  <li>
                    <span className="text-emerald-400 font-mono mr-2">&gt;</span>
                    Programas de valores y vinculación comunitaria.
                  </li>
                  <li>
                    <span className="text-emerald-400 font-mono mr-2">&gt;</span>
                    Relación con clubes y patrocinadores locales.
                  </li>
                </ul>

                {/* CTAs */}
                <div className="mt-7 flex flex-wrap gap-3 font-mono text-xs sm:text-sm">
                  <a
                    href="#contact"
                    className="rounded-md bg-emerald-400 px-5 py-2.5 font-semibold text-[#0a0c0e] hover:bg-emerald-300 transition-colors"
                  >
                    ./contacto-club.sh
                  </a>
                  <a
                    href="https://mazatlanfc.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-[#323c47] bg-[#161b22] px-5 py-2.5 text-[#cbd5e1] hover:border-emerald-400/50 hover:text-emerald-300 transition-colors"
                  >
                    open mazatlanfc.com ↗
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Columna derecha: slideshow */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-[420px] sm:h-[500px] lg:h-[540px]"
          >
            <div className="term-window relative h-full w-full overflow-hidden">
              <div className="term-bar relative z-10 flex items-center justify-between px-4 py-2 font-mono text-[11px] text-[#647282]">
                <span>slideshow — canoneros/{idx + 1}.webp</span>
                <span>
                  [{idx + 1}/{GALLERY.length}]
                </span>
              </div>

              <div className="relative h-[calc(100%-2.25rem)] w-full">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={GALLERY[idx]}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  >
                    <Image
                      src={GALLERY[idx]}
                      alt="Cañoneros — actividad del club"
                      fill
                      sizes={PHOTO_SIZES}
                      quality={80}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c0e]/60 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Git-log style timeline */}
        <div className="mt-10 term-window overflow-hidden">
          <div className="term-bar px-4 py-2.5 font-mono text-xs text-[#647282]">
            git log --oneline ./canoneros-timeline
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#232a32] font-mono text-xs">
            {timeline.map((t) => (
              <li key={t.id} className="p-5">
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">{t.hash}</span>
                  <span className="rounded border border-[#232a32] bg-[#0b0e11] px-1.5 py-0.5 text-emerald-400">
                    {t.year}
                  </span>
                </div>
                <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#cbd5e1]">
                  {t.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
