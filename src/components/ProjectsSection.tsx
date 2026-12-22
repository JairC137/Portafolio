"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    repo: "Aureo",
    lang: "TypeScript",
    description:
      "Página de inicio y presencia web para AUREO, construida con stack moderno en TypeScript.",
    url: "https://github.com/JairC137/Aureo",
  },
  {
    repo: "ProFile",
    lang: "React Native + OpenAI",
    description:
      "App de escritorio que genera un CV personalizado para una posición específica utilizando la API de OpenAI.",
    url: "https://github.com/JairC137/ProFile",
  },
  {
    repo: "FakeArt",
    lang: "TypeScript",
    description:
      "Aplicativo social inspirado en Instagram pensado para compartir y descubrir imágenes creadas con IA.",
    url: "https://github.com/JairC137/FakeArt",
  },
  {
    repo: "AltarGS",
    lang: "HTML / Web",
    description:
      "Altar interactivo creado para el daily del equipo de Analítica de Datos GS.",
    url: "https://github.com/JairC137/AltarGS",
  },
  {
    repo: "CafePolitecnico",
    lang: "Python • Django • SQL",
    description:
      "Interfaz gráfica y gestión para PoliCafe desarrollada con Django, Python y base de datos SQL.",
    url: "https://github.com/JairC137/CafePolitecnico",
  },
  {
    repo: "BashShellCourse",
    lang: "Shell / Bash",
    description:
      "Colección de scripts, prácticas y utilidades de automatización en Bash y programación Shell.",
    url: "https://github.com/JairC137/BashShellCourse",
  },
];

export default function ProjectsSection() {
  return (
    <section className="border-t border-[#232a32] bg-[#0a0c0e] py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section prompt */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 font-mono">
          <div>
            <p className="text-xs sm:text-sm text-[#9aa7b8]">
              <span className="text-emerald-400">jair@olmos</span>
              <span className="text-[#647282]">:</span>
              <span className="text-sky-400">~</span>
              <span className="text-[#647282]">$ </span>
              <span className="text-[#e6edf3]">gh repo list JairC137 --featured</span>
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#e6edf3]">
              Proyectos personales
            </h2>
          </div>

          <a
            href="https://github.com/JairC137?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#9aa7b8] hover:text-emerald-400 transition-colors"
          >
            <FaGithub />
            <span>ver todos en github.com/JairC137</span>
            <span aria-hidden>↗</span>
          </a>
        </div>

        {/* Repository cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, idx) => (
            <motion.a
              key={project.repo}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              viewport={{ once: true }}
              className="group term-window flex flex-col justify-between overflow-hidden hover:border-[#3c4856] transition-colors"
            >
              <div>
                <div className="term-bar flex items-center justify-between px-4 py-2.5 font-mono text-[11px] text-[#647282]">
                  <span className="truncate">JairC137/{project.repo}</span>
                  <FaExternalLinkAlt className="shrink-0 text-[10px] text-[#647282] group-hover:text-emerald-400 transition-colors" />
                </div>

                <div className="p-5">
                  <h3 className="font-mono text-base font-bold text-[#e6edf3] group-hover:text-emerald-400 transition-colors">
                    ./{project.repo}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9aa7b8]">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#232a32] bg-[#0d1014] px-5 py-3 font-mono text-xs">
                <span className="flex items-center gap-2 text-[#cbd5e1]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  {project.lang}
                </span>
                <span className="text-[#647282] group-hover:text-emerald-400 transition-colors">
                  open ↗
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
