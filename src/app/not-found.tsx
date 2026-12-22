// app/not-found.tsx
import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-[#0a0c0e] px-4 py-24 text-[#e6edf3]">
      <section className="w-full max-w-4xl term-window overflow-hidden">
        <div className="term-bar flex items-center justify-between px-4 py-3 font-mono text-xs text-[#9aa7b8]">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/70" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
            <span className="ml-2">stderr — exit code 404</span>
          </div>
          <span className="text-red-400">ENOENT</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-8 sm:gap-10 p-6 sm:p-10 items-center">
          {/* Imagen animada */}
          <div className="mx-auto w-full max-w-xs">
            <div className="overflow-hidden rounded-xl border border-[#323c47] bg-[#0b0e11] p-2">
              <Image
                src="/images/this-is-fine.webp"
                alt="Mascota mirando el caos con cara de 'todo bien'"
                width={480}
                height={266}
                unoptimized
                className="w-full aspect-square rounded-lg object-cover"
                priority
              />
            </div>
          </div>

          {/* Mensaje terminal */}
          <div className="text-center md:text-left">
            <p className="font-mono text-xs sm:text-sm text-red-400">
              bash: cd: ruta_solicitada: No such file or directory
            </p>

            <h1 className="mt-3 font-mono text-6xl sm:text-7xl font-bold tracking-tight text-[#e6edf3]">
              404
            </h1>

            <h2 className="mt-2 font-mono text-xl sm:text-2xl font-semibold text-amber-400">
              ¡Ups! Página no encontrada
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9aa7b8]">
              Parece que la URL que ingresaste no existe o fue movida. Tranquilo, en
              el mundo del desarrollo esto pasa más de lo que crees.
            </p>

            <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-3 font-mono text-xs sm:text-sm">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-md bg-emerald-400 px-6 py-2.5 font-semibold text-[#0a0c0e] hover:bg-emerald-300 transition-colors"
              >
                cd ~ (Volver al inicio)
              </Link>

              <Link
                href="/#contacto"
                className="inline-flex items-center justify-center rounded-md border border-[#323c47] bg-[#161b22] px-6 py-2.5 text-[#cbd5e1] hover:border-emerald-400/60 hover:text-emerald-300 transition-colors"
              >
                ./contactame.sh
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
