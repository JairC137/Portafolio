"use client";

import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
  FaTwitter,
} from "react-icons/fa";

const socials = [
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/skinny.bitch_7",
  },
  { icon: FaTwitter, label: "X", href: "https://twitter.com/" },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jolmosdev",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    href: "https://wa.me/5215555555555",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-[#232a32] bg-[#0a0c0e] py-20 lg:py-24 px-4 sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mx-auto w-full max-w-4xl"
      >
        <div className="term-window overflow-hidden">
          <div className="term-bar flex items-center justify-between px-4 py-2.5 font-mono text-xs text-[#647282]">
            <span>jair@olmos: ~/about — ./connect.sh</span>
            <span className="text-emerald-400">ONLINE</span>
          </div>

          <div className="px-6 sm:px-10 py-12 text-center">
            <h2 className="font-mono text-3xl sm:text-4xl font-bold text-[#e6edf3]">
              Conecta conmigo
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#9aa7b8]">
              ¡Siempre abierto a nuevas ideas, comunidades y colaboraciones!
            </p>

            <ul className="mt-8 flex flex-wrap justify-center gap-3 font-mono text-xs sm:text-sm">
              {socials.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex items-center gap-2.5 rounded-md border border-[#232a32] bg-[#0b0e11] px-5 py-3 text-[#cbd5e1] hover:border-emerald-400/60 hover:text-emerald-300 transition-colors"
                  >
                    <Icon className="text-lg text-emerald-400" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
