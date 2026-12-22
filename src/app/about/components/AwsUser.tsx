"use client";

import Image from "next/image";
import { motion, useReducedMotion, easeInOut } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import { FaLinkedin, FaMeetup } from "react-icons/fa";
import { useMemo } from "react";

const IMAGES = 5;
const CARDS_TO_SHOW = 5;
const gallery = Array.from(
  { length: IMAGES },
  (_, i) => `/images/aws-gallery/${i + 1}.webp`
);

const IMG_SIZES = "(min-width:1024px) 224px, (min-width:640px) 192px, 160px";

const POSITIONS = [
  { top: "0%", left: "6%", rotate: -6 },
  { top: "14%", right: "2%", rotate: 5 },
  { top: "46%", left: "14%", rotate: 3 },
  { top: "56%", right: "6%", rotate: -4 },
  { top: "26%", left: "40%", rotate: 8 },
];

export default function AwsGroup() {
  const prefersReduced = useReducedMotion();
  const picks = useMemo(() => gallery.slice(0, CARDS_TO_SHOW), []);

  return (
    <section
      id="comunidad"
      className="relative isolate overflow-hidden border-t border-[#232a32] bg-[#0a0c0e] py-20 lg:py-24 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 font-mono text-xs sm:text-sm text-[#9aa7b8]">
          <span className="text-emerald-400">jair@olmos</span>
          <span className="text-[#647282]">:</span>
          <span className="text-sky-400">~/about</span>
          <span className="text-[#647282]">$ </span>
          <span className="text-[#e6edf3]">./ajolotes-en-la-nube.sh</span>
        </p>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Columna izquierda: tarjeta terminal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-full"
          >
            <div className="term-window overflow-hidden">
              <div className="term-bar flex items-center justify-between px-4 py-2.5 font-mono text-xs text-[#647282]">
                <span>aws-community.log</span>
                <span className="text-amber-400">AWS_USER_GROUP</span>
              </div>

              <div className="p-6 sm:p-8 lg:p-10">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-16 w-16 shrink-0 rounded-lg border border-[#323c47] bg-[#161b22] p-2">
                    <Image
                      src="/images/ajolotes-logo.webp"
                      alt="Ajolotes en la Nube"
                      width={64}
                      height={64}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="block font-mono text-xs tracking-wider uppercase text-emerald-400">
                      AWS Community Member
                    </span>
                    <h2 className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#e6edf3]">
                      Ajolotes en la Nube
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#9aa7b8] leading-relaxed">
                  Miembro <strong className="text-[#e6edf3]">activo</strong> y{" "}
                  <strong className="text-[#e6edf3]">apasionado</strong> de las
                  comunidades <em className="text-[#e6edf3]">tech</em>. Participo en
                  charlas, <em>meetups</em> y mentorías, compartiendo buenas prácticas
                  de <strong className="font-mono text-amber-300">AWS</strong>,
                  arquitectura <em>serverless</em> e IA generativa. Impulso a más
                  personas a{" "}
                  <strong className="text-[#e6edf3]">
                    aprender, crecer y lanzar ideas
                  </strong>
                  .
                </p>

                {/* Bullets */}
                <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-[#cbd5e1]">
                  {[
                    "Integración con la comunidad",
                    "Acompañamiento a speakers",
                    "Participación activa en la comunidad",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <FiCheckCircle className="mt-0.5 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Métricas */}
                <div className="mt-8 grid grid-cols-2 divide-x divide-[#232a32] rounded-lg border border-[#232a32] bg-[#0b0e11] py-4 text-center font-mono">
                  {[
                    { value: "12+", label: "eventos/año" },
                    { value: "1,200+", label: "miembros" },
                  ].map((s) => (
                    <div key={s.label} className="px-3">
                      <div className="text-2xl font-bold text-emerald-400">
                        {s.value}
                      </div>
                      <div className="mt-1 text-[11px] uppercase tracking-wider text-[#647282]">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="mt-7 flex flex-wrap gap-3 font-mono text-xs sm:text-sm">
                  <a
                    href="https://www.linkedin.com/in/jolmosdev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-[#323c47] bg-[#161b22] px-4 py-2.5 font-medium text-[#e6edf3] hover:border-emerald-400/60 hover:text-emerald-300 transition-colors"
                  >
                    <FaLinkedin className="text-sky-400" /> Únete en LinkedIn
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-md border border-[#232a32] px-4 py-2.5 text-[#9aa7b8] hover:border-[#323c47] hover:text-[#e6edf3] transition-colors"
                  >
                    <FaMeetup className="text-amber-400" /> Ver eventos
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Columna derecha: collage animado */}
          <div className="relative h-[500px] sm:h-[560px] lg:h-[600px]">
            {picks.map((src, i) => {
              const pos = POSITIONS[i % POSITIONS.length];
              const floatAnim = prefersReduced
                ? {}
                : {
                    animate: { y: [0, -8, 0] },
                    transition: {
                      duration: 6 + i,
                      repeat: Infinity,
                      ease: easeInOut,
                      delay: i * 0.4,
                    },
                  };

              return (
                <motion.div
                  key={src}
                  className="absolute drop-shadow-2xl"
                  style={pos}
                  whileHover={{
                    scale: 1.04,
                    rotate: 0,
                    zIndex: 20,
                  }}
                  {...floatAnim}
                >
                  <div className="relative h-52 w-40 sm:h-64 sm:w-48 lg:h-72 lg:w-56 rounded-xl overflow-hidden border border-[#323c47] bg-[#101317]">
                    <Image
                      src={src}
                      alt="AWS community moment"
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
        </div>
      </div>
    </section>
  );
}
