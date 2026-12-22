"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import { FaGithub, FaLinkedin, FaFilePdf, FaTerminal } from "react-icons/fa";

const QUICK_COMMANDS = ["whoami", "stack", "projects", "about", "help"] as const;

const COMMAND_OUTPUTS: Record<string, string[]> = {
  help: [
    "Comandos disponibles:",
    "  whoami     -> perfil y especialidad",
    "  stack      -> herramientas principales",
    "  projects   -> ir a proyectos personales",
    "  about      -> abrir /about",
    "  contact    -> ir a sección de contacto",
    "  clear      -> limpiar salida",
  ],
  whoami: [
    "José Jair Medrano Olmos — Ingeniero en Computación (IPN)",
    "Especialista en analítica, ETL, automatización, Cloud e IA.",
  ],
  stack: [
    "LANG:  Python, TypeScript, JavaScript, SQL, R",
    "DATA:  PostgreSQL, MongoDB, Snowflake, Airflow, Kafka, Tableau",
    "CLOUD: AWS, GCP, Azure, Power Platform, Docker, Linux",
  ],
};

export default function Hero() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ cmd: string; out: string[] }[]>([
    {
      cmd: "status --ready",
      out: ["[OK] Sistema en línea • Ciudad de México (UTC-6) • Disponible para proyectos"],
    },
  ]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    if (cmd === "about") {
      setHistory((prev) => [
        ...prev.slice(-2),
        { cmd, out: ["Redirigiendo a /about ..."] },
      ]);
      router.push("/about");
      return;
    }

    if (cmd === "projects" || cmd === "proyectos") {
      setHistory((prev) => [
        ...prev.slice(-2),
        { cmd, out: ["Saltando a #proyectos ..."] },
      ]);
      document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (cmd === "contact" || cmd === "contacto") {
      setHistory((prev) => [
        ...prev.slice(-2),
        { cmd, out: ["Saltando a #contacto ..."] },
      ]);
      document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const out = COMMAND_OUTPUTS[cmd] ?? [
      `zsh: command not found: ${cmd} (escribe "help" para ver opciones)`,
    ];

    setHistory((prev) => [...prev.slice(-2), { cmd, out }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  return (
    <section
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#0a0c0e] px-4 py-12 sm:px-6 lg:py-16"
    >
      <div className="w-full max-w-6xl">
        <div className="term-window overflow-hidden">
          {/* Terminal top bar */}
          <div className="term-bar flex items-center justify-between px-4 py-3 font-mono text-xs text-[#9aa7b8]">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-amber-400/70" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
              <span className="ml-3 hidden sm:inline text-[#9aa7b8]">
                jair@olmos: ~ — zsh
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-[#647282]">
              <span>tty0</span>
              <span className="hidden sm:inline">UTF-8</span>
            </div>
          </div>

          {/* Tmux split body */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] divide-y lg:divide-y-0 lg:divide-x divide-[#232a32]">
            {/* Left pane: Identity + Actions + Interactive prompt */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <p className="font-mono text-xs sm:text-sm text-[#9aa7b8] mb-5">
                  <span className="text-emerald-400">jair@olmos</span>
                  <span className="text-[#647282]">:</span>
                  <span className="text-sky-400">~</span>
                  <span className="text-[#647282]">$ </span>
                  <span className="text-[#e6edf3]">whoami --verbose</span>
                </p>

                <h1 className="font-mono text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#e6edf3] leading-[1.15]">
                  José Jair Medrano Olmos
                </h1>

                <p className="mt-3 font-mono text-sm sm:text-base text-emerald-400">
                  &gt; Especialista en soluciones basadas en datos
                  <span className="term-cursor ml-1.5" aria-hidden />
                </p>

                <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#9aa7b8]">
                  Consultor tecnológico con experiencia en análisis, automatización y
                  visualización de datos. Transformo información en decisiones
                  estratégicas mediante{" "}
                  <span className="font-mono text-[#e6edf3]">Python</span>,{" "}
                  <span className="font-mono text-[#e6edf3]">Power Platform</span>,{" "}
                  <span className="font-mono text-[#e6edf3]">APIs</span> y dashboards
                  interactivos.
                </p>

                {/* Primary CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs sm:text-sm">
                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-2 rounded-md bg-emerald-400 px-5 py-2.5 font-semibold text-[#0a0c0e] hover:bg-emerald-300 transition-colors"
                  >
                    <FaTerminal className="text-xs" />
                    ./contactame.sh
                  </a>

                  <a
                    href="/CV-JoseJairMedrano.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-[#323c47] bg-[#161b22] px-5 py-2.5 text-[#e6edf3] hover:border-emerald-400/60 hover:text-emerald-300 transition-colors"
                  >
                    <FaFilePdf className="text-amber-400" />
                    open CV.pdf
                  </a>

                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#232a32] px-4 py-2.5 text-[#9aa7b8] hover:border-[#323c47] hover:text-[#e6edf3] transition-colors"
                  >
                    cd /about
                  </Link>
                </div>
              </div>

              {/* Interactive Mini Shell */}
              <div className="mt-8 rounded-lg border border-[#232a32] bg-[#0b0e11] p-4 font-mono text-xs">
                <div className="flex flex-wrap items-center gap-1.5 border-b border-[#232a32] pb-3 mb-3">
                  <span className="text-[#647282] mr-1">quick:</span>
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => executeCommand(cmd)}
                      className="rounded border border-[#232a32] bg-[#12161c] px-2 py-0.5 text-[11px] text-[#9aa7b8] hover:border-emerald-400/50 hover:text-emerald-300 transition-colors cursor-pointer"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>

                {history.length > 0 && (
                  <div className="space-y-2 mb-3 max-h-36 overflow-y-auto pr-1">
                    {history.map((item, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="text-[#9aa7b8]">
                          <span className="text-emerald-400">$</span> {item.cmd}
                        </div>
                        {item.out.map((line, i) => (
                          <div key={i} className="pl-3 text-[#cbd5e1] whitespace-pre-wrap">
                            {line}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                  <label htmlFor="hero-cli-input" className="text-emerald-400 shrink-0">
                    $
                  </label>
                  <input
                    id="hero-cli-input"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder='escribe "help", "stack", "projects" o "about"...'
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full bg-transparent text-[#e6edf3] placeholder-[#4b5563] focus:outline-none"
                  />
                </form>
              </div>
            </div>

            {/* Right pane: Portrait preview + Metadata */}
            <div className="flex flex-col justify-between bg-[#0d1014] p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#647282] mb-5">
                  <span>imgcat ./jair-foto.webp</span>
                  <span className="text-emerald-400/80">49 KB</span>
                </div>

                <div className="flex justify-center">
                  <div className="relative h-64 w-64 sm:h-72 sm:w-72 rounded-xl border border-[#232a32] bg-[#101317] p-3">
                    <div className="relative h-full w-full overflow-hidden rounded-lg">
                      <Image
                        src="/images/jair-foto.webp"
                        alt="José Jair Medrano Olmos"
                        fill
                        priority
                        sizes="(min-width: 1024px) 288px, 256px"
                        className="object-cover mask-brush"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* System metadata */}
              <div className="mt-6 space-y-2 border-t border-[#232a32] pt-5 font-mono text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[#647282]">HOST</span>
                  <span className="text-[#e6edf3]">IPN / Ing. Computación</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#647282]">FOCUS</span>
                  <span className="text-[#e6edf3]">Data • ETL • Cloud • IA</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#647282]">LOC</span>
                  <span className="text-[#e6edf3]">CDMX, México</span>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-[#232a32] text-[#9aa7b8]">
                  <a
                    href="https://github.com/JairC137/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                  >
                    <FaGithub /> github.com/JairC137
                  </a>
                  <a
                    href="https://www.linkedin.com/in/jolmosdev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                  >
                    <FaLinkedin /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
