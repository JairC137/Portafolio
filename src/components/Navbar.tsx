/* components/Navbar.tsx */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "inicio", href: "#inicio" },
  { name: "sobre-mi", href: "#sobre-mi" },
  { name: "empresas", href: "#empresas" },
  { name: "proyectos", href: "#proyectos" },
  { name: "habilidades", href: "#habilidades" },
  { name: "contacto", href: "#contacto" },
  { name: "/about", href: "/about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#232a32] bg-[#0a0c0e]/90 backdrop-blur-md">
        <nav
          aria-label="Menú principal"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 font-mono"
        >
          {/* Prompt / Brand */}
          <Link
            href="/"
            className="flex items-center gap-1 text-sm sm:text-base font-semibold tracking-tight text-[#e6edf3] hover:text-emerald-300 transition-colors"
          >
            <span className="text-emerald-400">jair@olmos</span>
            <span className="text-[#647282]">:</span>
            <span className="text-sky-400">~</span>
            <span className="text-[#647282]">$</span>
            <span className="term-cursor ml-1 !h-4 !w-2" aria-hidden />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
            {links.map(({ name, href }) => {
              const isRoute = href.startsWith("/");
              const active = isRoute && pathname === href;
              return (
                <Link
                  key={name}
                  href={href}
                  className={`rounded-md px-2.5 py-1.5 transition-colors ${
                    isRoute
                      ? "ml-2 border border-[#323c47] bg-[#161b22] text-emerald-400 hover:border-emerald-400/60 hover:text-emerald-300"
                      : active
                      ? "text-emerald-400"
                      : "text-[#9aa7b8] hover:bg-[#161b22] hover:text-[#e6edf3]"
                  }`}
                >
                  {isRoute ? name : `./${name}`}
                </Link>
              );
            })}
          </div>

          {/* Mobile menu toggle */}
          <button
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
            className="md:hidden inline-flex items-center gap-2 rounded-md border border-[#232a32] bg-[#101317] px-3 py-1.5 text-xs text-[#e6edf3] hover:border-[#323c47] transition-colors"
          >
            <FiMenu className="text-base text-emerald-400" />
            <span>menu</span>
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />

            <motion.aside
              key="sidebar"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 left-0 z-50 flex h-full w-[82%] max-w-xs flex-col border-r border-[#232a32] bg-[#0d1014] p-6 font-mono shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#232a32] pb-4">
                <span className="text-xs text-[#9aa7b8]">
                  <span className="text-emerald-400">jair@olmos</span>:
                  <span className="text-sky-400">~</span>$ ls
                </span>
                <button
                  aria-label="Cerrar menú"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md border border-[#232a32] p-1.5 text-[#9aa7b8] hover:border-[#323c47] hover:text-[#e6edf3]"
                >
                  <FiX className="text-lg" />
                </button>
              </div>

              <nav id="mobile-menu" className="mt-6 flex-1">
                <ul className="space-y-2 text-sm">
                  {links.map(({ name, href }) => {
                    const isRoute = href.startsWith("/");
                    return (
                      <li key={name}>
                        <Link
                          href={href}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center justify-between rounded-md px-3 py-2.5 text-[#e6edf3] hover:bg-[#161b22] hover:text-emerald-400 transition-colors"
                        >
                          <span>
                            <span className="mr-2 text-[#647282]">
                              {isRoute ? "cd" : "./"}
                            </span>
                            {name}
                          </span>
                          <span className="text-xs text-[#647282]">↵</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <p className="border-t border-[#232a32] pt-4 text-xs text-[#647282]">
                ESC para cerrar sesión
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
