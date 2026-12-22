"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SimpleNavbar() {
  const pathname = usePathname();
  const displayPath = pathname === "/" ? "~" : `~${pathname}`;

  const linkClasses = (href: string) =>
    `rounded-md px-3 py-1.5 text-xs sm:text-sm font-mono transition-colors ${
      pathname === href
        ? "border border-[#323c47] bg-[#161b22] text-emerald-400"
        : "text-[#9aa7b8] hover:bg-[#161b22] hover:text-[#e6edf3]"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#232a32] bg-[#0a0c0e]/90 backdrop-blur-md animate-fade-in-down">
      <nav
        aria-label="Navegación secundaria"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 font-mono"
      >
        <Link
          href="/"
          className="flex items-center gap-1 text-sm sm:text-base font-semibold tracking-tight text-[#e6edf3] hover:text-emerald-300 transition-colors"
        >
          <span className="text-emerald-400">jair@olmos</span>
          <span className="text-[#647282]">:</span>
          <span className="text-sky-400">{displayPath}</span>
          <span className="text-[#647282]">$</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link href="/" className={linkClasses("/")}>
            cd ~
          </Link>
          <Link href="/about" className={linkClasses("/about")}>
            ./about
          </Link>
        </div>
      </nav>
    </header>
  );
}
