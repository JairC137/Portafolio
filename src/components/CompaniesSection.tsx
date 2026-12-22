"use client";

import { motion } from "framer-motion";

const companies = [
  {
    perms: "drwxr-xr-x",
    slug: "pemex-logistica/",
    name: "PEMEX Logística",
    sector: "Sector Público • Energía & Logística",
    summary:
      "Diseño y operación de procesos ETL a gran escala, automatización de flujos de datos y tableros ejecutivos para monitoreo de KPIs.",
    tags: ["ETL", "KPIs", "Python", "SQL", "BI"],
  },
  {
    perms: "drwxr-xr-x",
    slug: "qualtrics-global/",
    name: "Qualtrics",
    sector: "Proyectos Internacionales • Experience Management",
    summary:
      "Implementación de soluciones basadas en datos, integración con APIs REST y automatización de pipelines analíticos en entornos globales.",
    tags: ["Qualtrics", "APIs REST", "Automatización", "Analytics"],
  },
];

export default function CompaniesSection() {
  return (
    <section className="border-t border-[#232a32] bg-[#0a0c0e] py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section prompt */}
        <div className="mb-8 font-mono">
          <p className="text-xs sm:text-sm text-[#9aa7b8]">
            <span className="text-emerald-400">jair@olmos</span>
            <span className="text-[#647282]">:</span>
            <span className="text-sky-400">~</span>
            <span className="text-[#647282]">$ </span>
            <span className="text-[#e6edf3]">ls -la ./empresas/</span>
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#e6edf3]">
            Empresas con las que he colaborado
          </h2>
        </div>

        <div className="term-window overflow-hidden">
          <div className="term-bar flex items-center justify-between px-4 py-2.5 font-mono text-xs text-[#647282]">
            <span>total {companies.length} directorios</span>
            <span>./empresas</span>
          </div>

          <div className="divide-y divide-[#232a32]">
            {companies.map((company, idx) => (
              <motion.article
                key={company.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="p-6 sm:p-8 hover:bg-[#13181f] transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 font-mono text-xs mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[#647282] hidden sm:inline">
                      {company.perms}
                    </span>
                    <span className="text-sky-400 font-semibold">
                      ./{company.slug}
                    </span>
                  </div>
                  <span className="text-amber-400/90">{company.sector}</span>
                </div>

                <h3 className="font-mono text-lg sm:text-xl font-bold text-[#e6edf3]">
                  {company.name}
                </h3>

                <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-[#9aa7b8]">
                  {company.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                  {company.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#232a32] bg-[#0b0e11] px-2.5 py-1 text-[#cbd5e1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          <div className="border-t border-[#232a32] bg-[#0d1014] px-6 py-3 font-mono text-xs text-[#647282]">
            <span className="text-emerald-400">#</span> Consultoría adicional en
            analítica, Power Platform y arquitectura en la nube.
          </div>
        </div>
      </div>
    </section>
  );
}
