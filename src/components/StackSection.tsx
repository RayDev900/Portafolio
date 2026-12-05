import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";

/* ───────── Datos ───────── */

type Lens = "reclutador" | "fundador" | "ingeniero";
type TechId = "react" | "tailwind" | "node" | "sql" | "python" | "git";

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
    id: "python",
    name: "Python",
    layer: "Backend",
    rgb: "55,118,171",
    kills: "Tareas repetitivas que nadie quiere hacer",
    lens: {
      reclutador: "Scripting y automatización con código claro y probado.",
      fundador: "Automatizas procesos y ahorras horas cada semana.",
      ingeniero: "Menos magia: scripts simples, documentados y fáciles de delegar.",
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
    case "python":
      return (
        <svg {...s} fill="#3776ab" stroke="none">
          <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" />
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
