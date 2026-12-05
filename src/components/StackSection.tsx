import { useEffect, useRef, useState } from "react";

import { useTheme } from "./ThemeProvider";
import { TechLogo, type TechId } from "@/components/TechLogo";

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€ Datos â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

type Lens = "reclutador" | "fundador" | "ingeniero";
type Layer = "Frontend" | "Backend" | "Datos" | "Flujo" | "IA";
type Category = "front" | "back" | "ia";
type Filter = "all" | Category;
interface Tech {
  id: TechId;
  name: string;
  layer: Layer;
  rgb: string; // color de marca en RGB para brillos
  kills: string;
  lens: Record<Lens, string>;
}

const CATEGORIES: { id: Filter; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "front", label: "Frontend" },
  { id: "back", label: "Backend" },
  { id: "ia", label: "IA" },
];

const CATEGORY_BY_LAYER: Record<Layer, Category> = {
  Frontend: "front",
  Backend: "back",
  Datos: "back",
  Flujo: "back",
  IA: "ia",
};

const LENSES: { id: Lens; label: string; tag: string }[] = [
  { id: "reclutador", label: "Reclutador", tag: "Lo domino" },
  { id: "fundador", label: "Fundador", tag: "Te ahorra" },
  { id: "ingeniero", label: "Ingeniero", tag: "El trade-off" },
];

const TECHS: Tech[] = [
  {
    id: "html",
    name: "HTML",
    layer: "Frontend",
    rgb: "227,79,38",
    kills: "Estructuras que se rompen al cambiar de pantalla",
    lens: {
      reclutador: "SemÃ¡ntica clara y accesible desde el primer elemento.",
      fundador: "PÃ¡ginas que se indexan bien y cargan rÃ¡pido.",
      ingeniero: "Menos divs por costumbre, mÃ¡s significado en cada etiqueta.",
    },
  },
  {
    id: "css",
    name: "CSS",
    layer: "Frontend",
    rgb: "21,114,182",
    kills: "Layouts que solo funcionan en tu pantalla",
    lens: {
      reclutador: "MaquetaciÃ³n responsive y consistente en cualquier dispositivo.",
      fundador: "Una web que se ve bien donde la vean tus clientes.",
      ingeniero: "Flexbox y grid con intenciÃ³n, sin hacks de positioning.",
    },
  },
  {
    id: "js",
    name: "JavaScript",
    layer: "Frontend",
    rgb: "247,223,30",
    kills: "Interacciones que se sienten frÃ¡giles",
    lens: {
      reclutador: "Comportamiento claro, predecible y testeable.",
      fundador: "Interacciones que ayudan a convertir, no a distraer.",
      ingeniero: "Menos frameworks para lo que resuelve una funciÃ³n.",
    },
  },
  {
    id: "react",
    name: "React",
    layer: "Frontend",
    rgb: "97,218,251",
    kills: "Interfaces que se sienten lentas",
    lens: {
      reclutador: "Componentes reutilizables y estado bajo control.",
      fundador: "Pantallas rÃ¡pidas que convierten mÃ¡s visitas en clientes.",
      ingeniero: "MÃ¡s disciplina al diseÃ±ar componentes, a cambio de cero sorpresas.",
    },
  },
  {
    id: "tailwind",
    name: "Tailwind",
    layer: "Frontend",
    rgb: "56,189,248",
    kills: "CSS que nadie se atreve a tocar",
    lens: {
      reclutador: "DiseÃ±o consistente y rÃ¡pido de iterar.",
      fundador: "Cambios visuales en minutos, no en sprints.",
      ingeniero: "Clases largas a cambio de estilos que no se pisan entre sÃ­.",
    },
  },
  {
    id: "next",
    name: "Next.js",
    layer: "Frontend",
    rgb: "255,255,255",
    kills: "PÃ¡ginas que tardan en aparecer",
    lens: {
      reclutador: "Renderizado hÃ­brido y rutas claras, listo para producciÃ³n.",
      fundador: "Mejor carga inicial y SEO sin renunciar a React.",
      ingeniero: "Server components donde aportan, cliente solo donde hace falta.",
    },
  },
  {
    id: "node",
    name: "Node.js",
    layer: "Backend",
    rgb: "108,194,74",
    kills: "Endpoints que sufren con carga real",
    lens: {
      reclutador: "APIs con contratos claros, validaciÃ³n y auth.",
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
      fundador: "La base de datos decide cuÃ¡nto cuesta crecer.",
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
      reclutador: "Scripting y automatizaciÃ³n con cÃ³digo claro y probado.",
      fundador: "Automatizas procesos y ahorras horas cada semana.",
      ingeniero: "Menos magia: scripts simples, documentados y fÃ¡ciles de delegar.",
    },
  },
  {
    id: "git",
    name: "Git y CI/CD",
    layer: "Flujo",
    rgb: "240,80,50",
    kills: "Subir a producciÃ³n rezando",
    lens: {
      reclutador: "Ramas limpias, revisiones y despliegues automÃ¡ticos.",
      fundador: "Nuevas funciones en horas, con red de seguridad.",
      ingeniero: "Cada merge pasa por pruebas. Temer al deploy es deuda tÃ©cnica.",
    },
  },
  {
    id: "opencode",
    name: "OpenCode",
    layer: "IA",
    rgb: "226,232,240",
    kills: "Tareas repetitivas que se comen el dÃ­a",
    lens: {
      reclutador: "Flujo asistido por IA, con control total del cÃ³digo.",
      fundador: "MÃ¡s velocidad de entrega sin perder de vista lo que se construye.",
      ingeniero: "Agente en terminal: reviso cada cambio antes de aceptarlo.",
    },
  },
  {
    id: "claude",
    name: "Claude",
    layer: "IA",
    rgb: "217,119,87",
    kills: "Quedarse atascado sin una segunda opiniÃ³n",
    lens: {
      reclutador: "ResoluciÃ³n de problemas y revisiÃ³n de cÃ³digo con IA.",
      fundador: "Ideas y cÃ³digo desbloqueados cuando mÃ¡s lo necesitas.",
      ingeniero: "Lo uso para pensar y revisar; la decisiÃ³n final siempre es mÃ­a.",
    },
  },
];

const PHRASES = [
  "cuellos de botella",
  "consultas lentas",
  "despliegues frÃ¡giles",
  "bugs de producciÃ³n",
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€ Logos (SVG propios, simplificados, a color) â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€ Hooks â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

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

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€ Tarjeta de tecnologÃ­a â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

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
              <TechLogo id={tech.id} className="h-9 w-9" />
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

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€ SecciÃ³n â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

export default function StackSection() {
  const { theme } = useTheme();
  const hacker = theme === "hacker";
  const [lens, setLens] = useState<Lens>("reclutador");
  const [filter, setFilter] = useState<Filter>("all");
  const [phrase, setPhrase] = useState(0);
  const [gridRef, gridSeen] = useInView<HTMLDivElement>();

  useEffect(() => {
    const t = setInterval(() => setPhrase((p) => (p + 1) % PHRASES.length), 2600);
    return () => clearInterval(t);
  }, []);

  const visibleTechs = TECHS.filter(
    (tech) => filter === "all" || CATEGORY_BY_LAYER[tech.layer] === filter,
  );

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
        <span
          className={`inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 font-mono text-xs text-muted-foreground ${
            !hacker ? "border-[#1c2742] bg-[#0e1426]/60 text-[#8b97b5]" : ""
          }`}
        >
          <span className="size-2 rounded-full bg-primary-glow shadow-glow" aria-hidden="true" />
          03 Â· stack
        </span>
        <h2
          className={`mt-6 max-w-4xl text-[clamp(2.25rem,7vw,4.5rem)] font-bold leading-[1.05] tracking-tight ${hacker ? "text-foreground" : "text-[#f1f5ff]"} sm:text-7xl`}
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

        <div role="group" aria-label="Filtrar por categorÃ­a" className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c.id)}
                className={`rounded-full border px-4 py-2 font-mono text-xs font-medium transition focus-visible:outline focus-visible:outline-2 ${
                  hacker ? "focus-visible:outline-primary" : "focus-visible:outline-blue-400"
                } ${
                  active
                    ? hacker
                      ? "border-primary bg-primary text-primary-foreground shadow-glow"
                      : "border-[#3b82f6] bg-[#3b82f6] text-[#060a14] shadow-[0_0_24px_rgba(59,130,246,0.6)]"
                    : hacker
                      ? "border-border bg-card/60 text-muted-foreground hover:border-primary hover:text-foreground"
                      : "border-[#1c2742] bg-[#0e1426]/60 text-[#8b97b5] hover:border-[#3b82f6] hover:text-[#f1f5ff]"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Perspectiva"
          className={`mt-4 inline-flex rounded-full border p-1 ${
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
          {visibleTechs.map((t, i) => (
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
