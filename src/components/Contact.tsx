"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaEnvelope,
  FaCopy,
  FaCheck,
} from "react-icons/fa";
import { SiWhatsapp } from "react-icons/si";

const EMAIL = "jolmos.dev@gmail.com";

const socials = [
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    handle: "in/jolmosdev",
    href: "https://www.linkedin.com/in/jolmosdev",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    handle: "@JairC137",
    href: "https://github.com/JairC137",
  },
  {
    icon: FaTwitter,
    label: "Twitter",
    handle: "@jolmosdev",
    href: "https://twitter.com/jolmosdev",
  },
  {
    icon: SiWhatsapp,
    label: "WhatsApp",
    handle: "mensaje directo",
    href: "https://wa.me/5215555555555",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  return (
    <section
      className="border-t border-[#232a32] bg-[#0a0c0e] text-[#e6edf3] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 font-mono">
          <p className="text-xs sm:text-sm text-[#9aa7b8]">
            <span className="text-emerald-400">jair@olmos</span>
            <span className="text-[#647282]">:</span>
            <span className="text-sky-400">~</span>
            <span className="text-[#647282]">$ </span>
            <span className="text-[#e6edf3]">ssh contact@jolmos.dev</span>
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#e6edf3]">
            Contacto
          </h2>
        </div>

        <motion.div
          className="term-window overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="term-bar flex items-center justify-between px-4 py-2.5 font-mono text-xs text-[#647282]">
            <span>ssh session — jolmos.dev:22</span>
            <span className="text-emerald-400">CONNECTED</span>
          </div>

          <div className="p-6 sm:p-10">
            <div className="font-mono text-xs sm:text-sm text-[#9aa7b8] space-y-1 mb-6">
              <p>
                <span className="text-emerald-400">[OK]</span> Handshake completado.
              </p>
              <p className="text-base sm:text-lg text-[#e6edf3] font-sans pt-2">
                ¿Tienes un proyecto, reto de datos o idea en mente? ¡Conversemos!
              </p>
            </div>

            {/* Email primary actions */}
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs sm:text-sm">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2.5 rounded-md bg-emerald-400 px-5 py-3 font-semibold text-[#0a0c0e] hover:bg-emerald-300 transition-colors"
                aria-label="Enviar correo"
              >
                <FaEnvelope />
                {EMAIL}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-md border border-[#323c47] bg-[#161b22] px-4 py-3 text-[#cbd5e1] hover:border-emerald-400/60 hover:text-emerald-300 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <FaCheck className="text-emerald-400" />
                    copiado
                  </>
                ) : (
                  <>
                    <FaCopy />
                    copiar correo
                  </>
                )}
              </button>
            </div>

            {/* Social links */}
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
              {socials.map(({ icon: Icon, label, handle, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center justify-between rounded-lg border border-[#232a32] bg-[#0b0e11] px-4 py-3 text-[#cbd5e1] hover:border-emerald-400/50 hover:text-emerald-300 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="text-base text-emerald-400" />
                      <span>{label}</span>
                    </span>
                    <span className="text-[#647282] truncate ml-2">{handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#232a32] bg-[#0d1014] px-6 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#647282]">
            <span>© {new Date().getFullYear()} José Jair Medrano Olmos</span>
            <span>exit status 0</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
