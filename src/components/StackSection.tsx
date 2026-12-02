import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";

/* ───────── Datos ───────── */

type Lens = "reclutador" | "fundador" | "ingeniero";
type TechId = "react" | "ts" | "tailwind" | "node" | "sql" | "docker" | "cloud" | "git";

interface Tech {
  id: TechId;
  name: string;
  layer: string;
  rgb: string; // color de marca en RGB para brillos
  kills: string;
  lens: Record<Lens, string>;
}

const LENSES: { id: Lens; label: string; tag: string }[] = [
  { id: "reclutador", label: "Reclutador", tag: "Lo domino" },
  { id: "fundador", label: "Fundador", tag: "Te ahorra" },
  { id: "ingeniero", label: "Ingeniero", tag: "El trade-off" },
];

const TECHS: Tech[] = [
  {
    id: "react",
    name: "React",
    layer: "Frontend",
    rgb: "97,218,251",
    kills: "Interfaces que se sienten lentas",
    lens: {
      reclutador: "Componentes reutilizables y estado bajo control.",
      fundador: "Pantallas rápidas que convierten más visitas en clientes.",
      ingeniero: "Más disciplina al diseñar componentes, a cambio de cero sorpresas.",
    },
  },
  {
    id: "ts",
    name: "TypeScript",
    layer: "Frontend",
    rgb: "49,120,198",
    kills: "Bugs que solo aparecen en producción",
    lens: {
      reclutador: "Código tipado de punta a punta.",
      fundador: "Menos errores llegando a tus usuarios.",
      ingeniero: "Escribir tipos cuesta una tarde. Depurar sin ellos cuesta semanas.",
    },
  },
  {
    id: "tailwind",
    name: "Tailwind",
    layer: "Frontend",
    rgb: "56,189,248",
    kills: "CSS que nadie se atreve a tocar",
    lens: {
      reclutador: "Diseño consistente y rápido de iterar.",
      fundador: "Cambios visuales en minutos, no en sprints.",
      ingeniero: "Clases largas a cambio de estilos que no se pisan entre sí.",
    },
  },
  {
    id: "node",
    name: "Node.js",
    layer: "Backend",
    rgb: "108,194,74",
    kills: "Endpoints que sufren con carga real",
    lens: {
      reclutador: "APIs con contratos claros, validación y auth.",
      fundador: "Un backend aburrido y predecible. Es un elogio.",
      ingeniero: "Un solo lenguaje en todo el stack, a cambio de vigilar el event loop.",
    },
  },
  {
    id: "sql",
    name: "PostgreSQL",
    layer: "Datos",
    rgb: "96,165,250",
    kills: "La consulta de 800 ms que nadie admite",
    lens: {
      reclutador: "Modelado relacional y consultas optimizadas.",
      fundador: "La base de datos decide cuánto cuesta crecer.",
      ingeniero: "Pienso los accesos antes de crear la primera tabla. EXPLAIN primero.",
    },
  },
  {
    id: "docker",
    name: "Docker",
    layer: "Infra",
    rgb: "36,150,237",
    kills: "El famoso en mi máquina funciona",
    lens: {
      reclutador: "Entornos reproducibles de desarrollo a producción.",
      fundador: "Nuevos colaboradores productivos el primer día.",
      ingeniero: "Imágenes pequeñas y capas cacheadas. Cada segundo de build cuenta.",
    },
  },
  {
    id: "cloud",
    name: "Cloud",
    layer: "Infra",
    rgb: "255,153,0",
    kills: "El servidor que cae el día del lanzamiento",
    lens: {
      reclutador: "Despliegues en la nube con escalado automático.",
      fundador: "Tu producto aguanta el pico de usuarios sin drama.",
      ingeniero: "Infraestructura declarada, no clics. Más trabajo inicial, menos sustos.",
    },
  },
  {
    id: "git",
    name: "Git y CI/CD",
    layer: "Flujo",
    rgb: "240,80,50",
    kills: "Subir a producción rezando",
    lens: {
      reclutador: "Ramas limpias, revisiones y despliegues automáticos.",
      fundador: "Nuevas funciones en horas, con red de seguridad.",
      ingeniero: "Cada merge pasa por pruebas. Temer al deploy es deuda técnica.",
    },
  },
];

const PHRASES = [
  "cuellos de botella",
  "consultas lentas",
  "despliegues frágiles",
  "bugs de producción",
];

/* ───────── Logos (SVG propios, simplificados, a color) ───────── */

function Logo({ id, className = "h-10 w-10" }: { id: TechId; className?: string }) {
  const s = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.5,
  };
  switch (id) {
    case "react":
      return (
        <svg {...s} stroke="#61dafb">
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.7" fill="#61dafb" stroke="none" />
        </svg>
      );
    case "ts":
      return (
        <svg {...s}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178c6" stroke="none" />
          <path
            d="M6.5 11h5.5M9.2 11v7M14.5 11.6c1.4-.8 3.2-.4 3.2.8 0 1.6-3.2 1.2-3.2 3 0 1.2 1.9 1.7 3.3.7"
            stroke="#fff"
            strokeWidth="1.7"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg {...s} stroke="#38bdf8" strokeWidth="2">
          <path d="M2.5 9.5c1.1-3.2 3.3-4.3 6.3-3.4 1.9.6 3 2.7 6 2.7 1.7 0 3-.7 3.9-2M2.5 16c1.1-3.2 3.3-4.3 6.3-3.4 1.9.6 3 2.7 6 2.7 1.7 0 3-.7 3.9-2" />
        </svg>
      );
    case "node":
      return (
        <svg {...s} stroke="#6cc24a">
          <path d="M12 2.5l8.6 5v9L12 21.5l-8.6-5v-9z" fill="rgba(108,194,74,0.15)" />
          <path d="M9 15.5v-7l6 7v-7" strokeWidth="1.8" />
        </svg>
      );
    case "sql":
      return (
        <svg {...s} stroke="#60a5fa">
          <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="rgba(96,165,250,0.2)" />
          <path d="M4 5.5v6.5c0 1.7 3.6 3 8 3s8-1.3 8-3V5.5M4 12v6.5c0 1.7 3.6 3 8 3s8-1.3 8-3V12" />
        </svg>
      );
    case "docker":
      return (
        <svg {...s} stroke="#2496ed">
          <path d="M2 12.5h17.5c1-.2 1.8-.8 2.3-1.7-1-.4-1.7-1.2-1.8-2.3-.8.4-1.6.5-2.3.3" />
          <path d="M2 12.5c.4 4.2 3.5 6.5 8 6.5 5 0 8.3-2.6 9.5-6.5" />
          <rect x="4.5" y="9" width="3" height="3" />
          <rect x="8" y="9" width="3" height="3" />
          <rect x="11.5" y="9" width="3" height="3" />
          <rect x="8" y="5.5" width="3" height="3" />
          <rect x="11.5" y="5.5" width="3" height="3" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...s} stroke="#ff9900">
          <path
            d="M7 18.5a4.5 4.5 0 01-.6-8.96A6 6 0 0118 9.8a4.4 4.4 0 01-1 8.7z"
            fill="rgba(255,153,0,0.15)"
          />
        </svg>
      );
    case "git":
      return (
        <svg {...s} stroke="#f05032">
          <path d="M12 2.5l9.5 9.5-9.5 9.5L2.5 12z" fill="rgba(240,80,50,0.15)" />
          <circle cx="9.5" cy="9.5" r="1.4" />
          <circle cx="14.5" cy="14.5" r="1.4" />
          <circle cx="14.5" cy="9.5" r="1.4" />
          <path d="M9.5 11v2.5M10.9 9.5h2.2M14.5 11v2" />
        </svg>
      );
  }
}

/* ───────── Hooks ───────── */

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (!e) return;
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/* ───────── Tarjeta de tecnología ───────── */

function TechCard({
  tech,
  lens,
  index,
  visible,
  hacker,
}: {
  tech: Tech;
  lens: Lens;
  index: number;
  visible: boolean;
  hacker: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [m, setM] = useState({ x: 50, y: 50, rx: 0, ry: 0, on: false });

  const move = (e?: React.MouseEvent<HTMLDivElement>) => {
    if (!e) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setM({ x: px * 100, y: py * 100, rx: (0.5 - py) * 10, ry: (px - 0.5) * 12, on: true });
  };

  const rgb = tech.rgb;
  const glowColor = hacker ? "var(--primary-glow)" : `rgba(${rgb},0.95)`;
  const glowSoft = hacker ? "rgba(var(--primary-rgb, 59,130,246),0.16)" : `rgba(${rgb},0.16)`;

  return (
    <div
      className="transition-all duration-700 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(36px)",
        transitionDelay: `${index * 90}ms`,
      }}
    >
      <div
        ref={ref}
        onMouseMove={move}
        onMouseLeave={() => setM({ x: 50, y: 50, rx: 0, ry: 0, on: false })}
        className="relative rounded-2xl p-px transition-transform duration-200 ease-out will-change-transform"
        style={{
          transform: `perspective(900px) rotateX(${m.rx}deg) rotateY(${m.ry}deg) scale(${m.on ? 1.03 : 1})`,
        }}
      >
        {/* Borde que sigue al cursor */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: m.on ? 1 : 0.35,
            background: `radial-gradient(260px circle at ${m.x}% ${m.y}%, ${glowColor}, rgba(255,255,255,0.06) 60%)`,
          }}
        />
        <article
          className={`relative h-full min-h-[300px] overflow-hidden rounded-[15px] p-6 ${
            hacker
              ? "bg-card/85 border border-border backdrop-blur-md"
              : "bg-[#0e1426]/85 border border-[#1c2742] backdrop-blur-md"
          }`}
        >
          {/* Foco de luz interior */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: m.on ? 1 : 0,
              background: `radial-gradient(320px circle at ${m.x}% ${m.y}%, ${glowSoft}, transparent 65%)`,
            }}
          />
          <div className="relative flex items-start justify-between">
            <div
              className={`float grid h-16 w-16 place-items-center rounded-2xl border ${hacker ? "border-primary/20" : "border-[#1c2742]/30"}`}
              style={{
                background: `linear-gradient(145deg, ${hacker ? "rgba(var(--primary-rgb, 59,130,246),0.22)" : `rgba(${rgb},0.22)`}, ${hacker ? "rgba(var(--primary-rgb, 59,130,246),0.04)" : `rgba(${rgb},0.04)`})`,
                boxShadow: `0 0 36px ${hacker ? "rgba(var(--primary-rgb, 59,130,246),0.5)" : `rgba(${rgb},${m.on ? 0.5 : 0.2})`}`,
                animationDelay: `${index * -0.7}s`,
              }}
            >
              <Logo id={tech.id} className="h-9 w-9" />
            </div>
            <span
              className={`rounded-full border px-3 py-1 text-xs ${hacker ? "border-primary text-primary" : "border-[#1c2742]/40 text-[#8b97b5]"}`}
            >
              {tech.layer}
            </span>
          </div>

          <h3
            className={`relative mt-6 text-2xl font-semibold ${hacker ? "text-foreground" : "text-[#f1f5ff]"}`}
          >
            {tech.name}
          </h3>
          <p
            className={`relative mt-2 text-sm ${hacker ? "text-muted-foreground" : "text-[#8b97b5]"}`}
          >
            Mata
          </p>
          <p
            className={`relative text-[15px] font-medium leading-snug ${hacker ? "text-primary-glow" : ""}`}
            style={{ color: hacker ? "" : `rgb(${rgb})` }}
          >
            {tech.kills}
          </p>

          <div className="relative mt-5 border-t pt-4">
            <p className={`text-xs ${hacker ? "text-muted-foreground" : "text-[#8b97b5]"}`}>
              {LENSES.find((l) => l.id === lens)!.tag}
            </p>
            <p
              key={lens}
              className={`fadein mt-1 text-sm leading-relaxed ${hacker ? "text-foreground" : "text-[#f1f5ff]"}`}
            >
              {tech.lens[lens]}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}

/* ───────── Sección ───────── */

export default function StackSection() {
  const { theme } = useTheme();
  const hacker = theme === "hacker";
  const [lens, setLens] = useState<Lens>("reclutador");
  const [phrase, setPhrase] = useState(0);
  const [gridRef, gridSeen] = useInView<HTMLDivElement>();

  useEffect(() => {
    const t = setInterval(() => setPhrase((p) => (p + 1) % PHRASES.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="stack"
      className={`relative mx-auto max-w-[1120px] px-5 py-16 md:px-6 md:py-24 text-foreground overflow-hidden`}
    >
      <style>{`
        @keyframes swap{0%{opacity:0;transform:translateY(14px);filter:blur(6px)}15%,85%{opacity:1;transform:none;filter:none}100%{opacity:0;transform:translateY(-14px);filter:blur(6px)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes fadein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        .swap{animation:swap 2.6s ease both}
        .float{animation:float 5s ease-in-out infinite}
        .fadein{animation:fadein .4s ease both}
        @media (prefers-reduced-motion:reduce){.swap,.float,.fadein{animation:none}}
      `}</style>

      <div className="relative">
        <h2
          className={`max-w-4xl text-[clamp(2.25rem,7vw,4.5rem)] font-bold leading-[1.05] tracking-tight ${hacker ? "text-foreground" : "text-[#f1f5ff]"} sm:text-7xl`}
        >
          No colecciono logos. Mato{" "}
          <span
            key={phrase}
            aria-live="polite"
            className={`swap inline-block bg-gradient-to-r bg-clip-text text-transparent ${
              hacker
                ? "from-primary-glow/40 via-primary-glow to-primary-glow/60"
                : "from-blue-400/40 via-blue-400 to-blue-400/60"
            }`}
          >
            {PHRASES[phrase]}
          </span>
        </h2>

        <div
          role="group"
          aria-label="Perspectiva"
          className={`mt-8 inline-flex rounded-full border p-1 ${
            hacker ? "border-border bg-card/60" : "border-[#1c2742] bg-[#0e1426]/60"
          }`}
        >
          {LENSES.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={lens === l.id}
              onClick={() => setLens(l.id)}
              className={`rounded-full px-2.5 py-2 text-[11px] font-medium transition focus-visible:outline focus-visible:outline-2 sm:px-5 sm:text-sm ${
                hacker ? "focus-visible:outline-primary" : "focus-visible:outline-blue-400"
              } ${
                lens === l.id
                  ? hacker
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : `bg-[#3b82f6] text-[#060a14] shadow-[0_0_24px_rgba(59,130,246,0.6)]`
                  : hacker
                    ? "text-muted-foreground hover:text-foreground hover:border-primary"
                    : "text-[#8b97b5] hover:text-[#f1f5ff] hover:border-[#3b82f6]"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Tarjetas */}
        <div ref={gridRef} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECHS.map((t, i) => (
            <TechCard
              key={t.id}
              tech={t}
              lens={lens}
              index={i}
              visible={gridSeen}
              hacker={hacker}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
