"use client";

import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiPython,
  SiMongodb,
  SiPostgresql,
  SiTableau,
  SiApacheairflow,
  SiGooglecloud,
  SiAmazon,
  SiDocker,
  SiGrafana,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiJupyter,
  SiR,
  SiPostman,
  SiMysql,
  SiApachekafka,
  SiSnowflake,
  SiQlik,
  SiFirebase,
  SiRedis,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiNextdotjs,
} from "react-icons/si";
import "./Skills.css";

interface SkillItem {
  Icon: IconType;
  name: string;
}

const categories: Record<string, SkillItem[]> = {
  Lenguajes: [
    { Icon: SiPython, name: "Python" },
    { Icon: SiR, name: "R" },
    { Icon: SiTypescript, name: "TypeScript" },
    { Icon: SiJavascript, name: "JavaScript" },
  ],
  DataBase: [
    { Icon: SiMongodb, name: "MongoDB" },
    { Icon: SiPostgresql, name: "PostgreSQL" },
    { Icon: SiMysql, name: "MySQL" },
    { Icon: SiFirebase, name: "Firebase" },
    { Icon: SiRedis, name: "Redis" },
    { Icon: SiSnowflake, name: "Snowflake" },
  ],
  Visualizacion: [
    { Icon: SiTableau, name: "Tableau" },
    { Icon: SiQlik, name: "Qlik" },
    { Icon: SiGrafana, name: "Grafana" },
  ],
  Cloud: [
    { Icon: SiGooglecloud, name: "Google Cloud" },
    { Icon: SiAmazon, name: "AWS" },
  ],
  ETL: [
    { Icon: SiApacheairflow, name: "Apache Airflow" },
    { Icon: SiApachekafka, name: "Apache Kafka" },
  ],
  Otros: [
    { Icon: SiDocker, name: "Docker" },
    { Icon: SiScikitlearn, name: "Scikit-learn" },
    { Icon: SiPandas, name: "Pandas" },
    { Icon: SiNumpy, name: "NumPy" },
    { Icon: SiJupyter, name: "Jupyter" },
    { Icon: SiPostman, name: "Postman" },
    { Icon: SiHtml5, name: "HTML5" },
    { Icon: SiCss3, name: "CSS3" },
    { Icon: SiNextdotjs, name: "Next.js" },
  ],
};

const allIcons: SkillItem[] = Object.values(categories).flat();

const getIconsForFilter = (filter: string): SkillItem[] => {
  return filter === "Todos" ? allIcons : categories[filter] || [];
};

interface Bubble {
  x: number;
  y: number;
  dx: number;
  dy: number;
}

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("Todos");
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [icons, setIcons] = useState<SkillItem[]>(() => getIconsForFilter("Todos"));
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  const initializeBubbles = (count: number): Bubble[] => {
    const generated: Bubble[] = [];
    let attempts = 0;

    while (generated.length < count && attempts < 2000) {
      attempts++;
      const candidate: Bubble = {
        x: Math.random() * 84 + 6,
        y: Math.random() * 74 + 10,
        dx: (Math.random() - 0.5) * 0.45,
        dy: (Math.random() - 0.5) * 0.45,
      };

      const tooClose = generated.some((b) => {
        const dx = b.x - candidate.x;
        const dy = b.y - candidate.y;
        return Math.sqrt(dx * dx + dy * dy) < 9;
      });

      if (!tooClose) generated.push(candidate);
    }

    while (generated.length < count) {
      generated.push({
        x: Math.random() * 84 + 6,
        y: Math.random() * 74 + 10,
        dx: (Math.random() - 0.5) * 0.45,
        dy: (Math.random() - 0.5) * 0.45,
      });
    }

    return generated;
  };

  useEffect(() => {
    setBubbles(initializeBubbles(icons.length));
  }, [icons]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBubbles((prev) =>
        prev.map((b) => {
          const newX = b.x + b.dx;
          const newY = b.y + b.dy;
          let newDx = b.dx;
          let newDy = b.dy;

          if (newX < 3 || newX > 91) newDx = -newDx;
          if (newY < 4 || newY > 82) newDy = -newDy;

          return {
            x: Math.max(3, Math.min(91, newX)),
            y: Math.max(4, Math.min(82, newY)),
            dx: newDx,
            dy: newDy,
          };
        })
      );
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const handleFilterChange = (newFilter: string) => {
    setFilter(newFilter);
    setHoveredName(null);
    const newIcons = getIconsForFilter(newFilter);
    setIcons(newIcons);
    setBubbles(initializeBubbles(newIcons.length));
  };

  const handleMouseLeave = () => {
    setHoveredName(null);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    setBubbles((prev) =>
      prev.map((b) => {
        const bubbleX = (b.x / 100) * rect.width;
        const bubbleY = (b.y / 100) * rect.height;

        const dx = bubbleX - mouseX;
        const dy = bubbleY - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 1 || dist >= 120) return b;

        const force = (120 - dist) / 18;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;

        return {
          ...b,
          x: Math.max(3, Math.min(91, b.x + fx)),
          y: Math.max(4, Math.min(82, b.y + fy)),
        };
      })
    );
  };

  return (
    <section className="skills-section border-t border-[#232a32]">
      <div className="mx-auto max-w-6xl">
        {/* Prompt Header */}
        <div className="mb-8 text-left font-mono">
          <p className="text-xs sm:text-sm text-[#9aa7b8]">
            <span className="text-emerald-400">jair@olmos</span>
            <span className="text-[#647282]">:</span>
            <span className="text-sky-400">~</span>
            <span className="text-[#647282]">$ </span>
            <span className="text-[#e6edf3]">
              env --stack --filter={filter.toLowerCase()}
            </span>
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#e6edf3]">
            Habilidades adquiridas por experiencia laboral
          </h2>
        </div>

        {/* CLI Flag Filters */}
        <div className="skills-filters">
          {["Todos", ...Object.keys(categories)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleFilterChange(cat)}
              className={`skills-filter-btn ${filter === cat ? "active" : ""}`}
            >
              --{cat.toLowerCase()}
            </button>
          ))}
        </div>

        {/* Dark Terminal Monitor Window */}
        <div className="term-window overflow-hidden">
          <div className="term-bar flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 font-mono text-xs text-[#647282]">
            <div className="flex items-center gap-3">
              <span className="text-emerald-400">●</span>
              <span>
                proc-monitor [{filter.toLowerCase()}] • nodos activos:{" "}
                <span className="text-[#e6edf3]">{icons.length}</span>
              </span>
            </div>
            <span className="text-[#9aa7b8]">
              {hoveredName ? (
                <>
                  inspect: <span className="text-emerald-400">{hoveredName}</span>
                </>
              ) : (
                "mueve el cursor para interactuar"
              )}
            </span>
          </div>

          <div
            className="pecera-container"
            ref={containerRef}
            onMouseLeave={handleMouseLeave}
            onMouseMove={handleMouseMove}
          >
            {icons.map(({ Icon, name }, i) => (
              <div
                key={`${filter}-${name}`}
                className="burbuja"
                style={{
                  left: `${bubbles[i]?.x ?? 10}%`,
                  top: `${bubbles[i]?.y ?? 10}%`,
                }}
                title={name}
                onMouseEnter={() => setHoveredName(name)}
                onMouseLeave={() => setHoveredName(null)}
              >
                <Icon size={24} aria-label={name} />
              </div>
            ))}
          </div>

          {/* Readable monospace index footer */}
          <div className="border-t border-[#232a32] bg-[#0d1014] px-4 py-3 flex flex-wrap gap-2 justify-start font-mono text-[11px] text-[#9aa7b8]">
            {icons.map(({ name }) => (
              <span
                key={name}
                className={`rounded border px-2 py-0.5 transition-colors ${
                  hoveredName === name
                    ? "border-emerald-400/60 bg-emerald-400/10 text-emerald-300"
                    : "border-[#232a32] bg-[#101317] text-[#9aa7b8]"
                }`}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
