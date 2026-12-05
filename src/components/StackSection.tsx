import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";

/* ───────── Datos ───────── */

type Lens = "reclutador" | "fundador" | "ingeniero";
type Layer = "Frontend" | "Backend" | "Datos" | "Flujo" | "IA";
type Category = "front" | "back" | "ia";
type Filter = "all" | Category;
type TechId =
  | "html"
  | "css"
  | "js"
  | "react"
  | "tailwind"
  | "next"
  | "node"
  | "sql"
  | "python"
  | "git"
  | "opencode"
  | "claude";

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
      reclutador: "Semántica clara y accesible desde el primer elemento.",
      fundador: "Páginas que se indexan bien y cargan rápido.",
      ingeniero: "Menos divs por costumbre, más significado en cada etiqueta.",
    },
  },
  {
    id: "css",
    name: "CSS",
    layer: "Frontend",
    rgb: "21,114,182",
    kills: "Layouts que solo funcionan en tu pantalla",
    lens: {
      reclutador: "Maquetación responsive y consistente en cualquier dispositivo.",
      fundador: "Una web que se ve bien donde la vean tus clientes.",
      ingeniero: "Flexbox y grid con intención, sin hacks de positioning.",
    },
  },
  {
    id: "js",
    name: "JavaScript",
    layer: "Frontend",
    rgb: "247,223,30",
    kills: "Interacciones que se sienten frágiles",
    lens: {
      reclutador: "Comportamiento claro, predecible y testeable.",
      fundador: "Interacciones que ayudan a convertir, no a distraer.",
      ingeniero: "Menos frameworks para lo que resuelve una función.",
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
    id: "next",
    name: "Next.js",
    layer: "Frontend",
    rgb: "255,255,255",
    kills: "Páginas que tardan en aparecer",
    lens: {
      reclutador: "Renderizado híbrido y rutas claras, listo para producción.",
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
  {
    id: "opencode",
    name: "OpenCode",
    layer: "IA",
    rgb: "226,232,240",
    kills: "Tareas repetitivas que se comen el día",
    lens: {
      reclutador: "Flujo asistido por IA, con control total del código.",
      fundador: "Más velocidad de entrega sin perder de vista lo que se construye.",
      ingeniero: "Agente en terminal: reviso cada cambio antes de aceptarlo.",
    },
  },
  {
    id: "claude",
    name: "Claude",
    layer: "IA",
    rgb: "217,119,87",
    kills: "Quedarse atascado sin una segunda opinión",
    lens: {
      reclutador: "Resolución de problemas y revisión de código con IA.",
      fundador: "Ideas y código desbloqueados cuando más lo necesitas.",
      ingeniero: "Lo uso para pensar y revisar; la decisión final siempre es mía.",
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
    case "html":
      return (
        <svg {...s} fill="#e34f26" stroke="none">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
        </svg>
      );
    case "css":
      return (
        <svg {...s} fill="#1572b6" stroke="none">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" />
        </svg>
      );
    case "js":
      return (
        <svg {...s} fill="#f7df1e" stroke="none">
          <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
        </svg>
      );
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
    case "next":
      return (
        <svg {...s} fill="#ffffff" stroke="none">
          <path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" />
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
    case "opencode":
      return (
        <svg {...s} fill="#e2e8f0" stroke="none">
          <path d="M22 24H2V0h20zM17 4.8H7v14.4h10z" fillRule="evenodd" />
        </svg>
      );
    case "claude":
      return (
        <svg {...s} fill="#d97757" stroke="none">
          <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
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
          03 · stack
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

        <div role="group" aria-label="Filtrar por categoría" className="mt-8 flex flex-wrap gap-2">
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
