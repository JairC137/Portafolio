import "./globals.css";
import { JetBrains_Mono, IBM_Plex_Sans } from "next/font/google";
import ClientLayout from "./client-layout";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata = {
  title: "jair@olmos:~$ | Portafolio",
  icons: {
    icon: "/favicon.ico",
  },
  description:
    "José Jair Medrano Olmos — Consultor tecnológico especializado en soluciones basadas en datos, automatización, Cloud e IA.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`dark scroll-smooth ${jetbrainsMono.variable} ${ibmPlexSans.variable}`}
    >
      <body className="bg-[#0a0c0e] text-[#e6edf3] font-sans antialiased selection:bg-emerald-500/25 selection:text-emerald-200">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
