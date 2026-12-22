"use client";

import {
  SiPython,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiQualtrics,
} from "react-icons/si";
import {
  FaDatabase,
  FaChartBar,
  FaChartLine,
  FaMicrosoft,
  FaGithub,
  FaDocker,
  FaLinux,
} from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import React, { useEffect, useRef } from "react";

const icons = [
  { icon: SiPython, label: "Python" },
  { icon: SiJavascript, label: "JavaScript" },
  { icon: SiMongodb, label: "MongoDB" },
  { icon: SiPostgresql, label: "PostgreSQL" },
  { icon: FaDatabase, label: "SQL / Bases de Datos" },
  { icon: FaChartBar, label: "Business Intelligence" },
  { icon: FaChartLine, label: "Analítica" },
  { icon: FaMicrosoft, label: "Microsoft / Azure" },
  { icon: SiQualtrics, label: "Qualtrics" },
  { icon: FaDocker, label: "Docker" },
  { icon: FaLinux, label: "Linux" },
  { icon: FaGithub, label: "GitHub" },
];

export default function About() {
  const iconContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = iconContainerRef.current;
    const iconElements = container?.querySelectorAll(".about-icon");

    const handleMouseMove = (e: MouseEvent) => {
      iconElements?.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 140;
        const ratio = dist < maxDist ? (maxDist - dist) / maxDist : 0;

        (el as HTMLElement).style.transform = `translate(${dx * ratio * -0.35}px, ${dy * ratio * -0.35}px)`;
      });
    };

    const handleMouseLeave = () => {
      iconElements?.forEach((el) => {
        (el as HTMLElement).style.transform = "translate(0px, 0px)";
      });
    };

    container?.addEventListener("mousemove", handleMouseMove);
    container?.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      container?.removeEventListener("mousemove", handleMouseMove);
      container?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      className="border-t border-[#232a32] bg-[#0a0c0e] py-20 px-4 sm:px-6 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section prompt header */}
        <div className="mb-8 font-mono">
          <p className="text-xs sm:text-sm text-[#9aa7b8]">
            <span className="text-emerald-400">jair@olmos</span>
            <span className="text-[#647282]">:</span>
            <span className="text-sky-400">~</span>
            <span className="text-[#647282]">$ </span>
            <span className="text-[#e6edf3]">cat ./sobre-mi.md</span>
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#e6edf3]">
            Sobre mí
          </h2>
        </div>

        <div className="term-window overflow-hidden">
          <div className="term-bar flex items-center justify-between px-4 py-2.5 font-mono text-xs text-[#647282]">
            <span>sobre-mi.md — read-only</span>
            <span>LN 1–3 • UTF-8</span>
          </div>

          <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12 p-6 sm:p-8 lg:p-10 items-center">
            {/* Portrait + neofetch specs */}
            <motion.div
              className="flex flex-col items-center md:items-start"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <div className="relative h-64 w-64 sm:h-72 sm:w-72 overflow-hidden rounded-xl border border-[#323c47] bg-[#161b22]">
                <Image
                  src="/images/perfil.webp"
                  alt="José Jair Medrano"
                  fill
                  sizes="(min-width: 768px) 288px, 256px"
                  className="object-cover"
                />
              </div>

              <div className="mt-5 w-full max-w-72 rounded-lg border border-[#232a32] bg-[#0b0e11] p-3.5 font-mono text-xs space-y-1.5">
                <div>
                  <span className="text-emerald-400">edu</span>
                  <span className="text-[#647282]">: </span>
                  <span className="text-[#cbd5e1]">Ing. en Computación (IPN)</span>
                </div>
                <div>
                  <span className="text-emerald-400">role</span>
                  <span className="text-[#647282]">: </span>
                  <span className="text-[#cbd5e1]">Consultor de Datos</span>
                </div>
                <div>
                  <span className="text-emerald-400">core</span>
                  <span className="text-[#647282]">: </span>
                  <span className="text-[#cbd5e1]">ETL • Python • Azure</span>
                </div>
              </div>
            </motion.div>

            {/* Numbered markdown body */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              viewport={{ once: true }}
            >
              <p className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-5">
                # Consultor tecnológico orientado a datos y soluciones automatizadas
              </p>

              <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#cbd5e1]">
                <div className="flex gap-4">
                  <span className="font-mono text-xs text-[#4b5563] pt-1 select-none">
                    01
                  </span>
                  <p>
                    Soy ingeniero en computación por el{" "}
                    <span className="text-[#e6edf3] font-medium">IPN</span> con
                    experiencia en proyectos de gran escala en el sector público y
                    privado. He trabajado con{" "}
                    <span className="text-[#e6edf3] font-medium">PEMEX Logística</span>{" "}
                    en procesos ETL y visualización de KPIs, y en proyectos
                    internacionales con{" "}
                    <span className="text-[#e6edf3] font-medium">Qualtrics</span>.
                  </p>
                </div>

                <div className="flex gap-4">
                  <span className="font-mono text-xs text-[#4b5563] pt-1 select-none">
                    02
                  </span>
                  <p>
                    Me especializo en soluciones que integran automatización, análisis
                    y visualización de datos usando{" "}
                    <span className="font-mono text-emerald-300/90 text-sm">
                      Power Platform
                    </span>
                    ,{" "}
                    <span className="font-mono text-emerald-300/90 text-sm">Python</span>,{" "}
                    <span className="font-mono text-emerald-300/90 text-sm">
                      APIs REST
                    </span>{" "}
                    y{" "}
                    <span className="font-mono text-emerald-300/90 text-sm">Azure</span>.
                  </p>
                </div>

                <div className="flex gap-4">
                  <span className="font-mono text-xs text-[#4b5563] pt-1 select-none">
                    03
                  </span>
                  <p>
                    Mi enfoque es aportar valor real con cada línea de código,
                    optimizando procesos y ayudando a las organizaciones a tomar
                    decisiones basadas en datos.
                  </p>
                </div>
              </div>

              <div className="mt-8 pl-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md border border-[#323c47] bg-[#161b22] px-5 py-2.5 font-mono text-xs sm:text-sm font-medium text-emerald-400 hover:border-emerald-400/60 hover:bg-[#1c232c] transition-colors"
                >
                  <span>cd /about &amp;&amp; ./mas-sobre-mi.sh</span>
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Interactive tech icons strip */}
          <div
            ref={iconContainerRef}
            className="border-t border-[#232a32] bg-[#0d1014] px-6 py-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              {icons.map(({ icon: Icon, label }, idx) => (
                <div
                  key={idx}
                  title={label}
                  className="about-icon flex h-11 w-11 items-center justify-center rounded-lg border border-[#232a32] bg-[#12161c] text-xl text-[#9aa7b8] transition-colors duration-200 hover:border-emerald-400/50 hover:text-emerald-400 cursor-pointer"
                >
                  <Icon aria-label={label} role="img" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
