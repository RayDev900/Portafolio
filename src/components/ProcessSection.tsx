import { useState, useEffect } from "react";
import { useTheme } from "./ThemeProvider";

/*
 * Sección "Proceso de trabajo" — línea de tiempo de los pasos del flujo Full-Stack.
 * - Diseño coherente con la identidad de marca (oscuro, tecnológico, limpio).
 * - Desktop: línea horizontal con pasos lado a lado.
 * - Móvil: línea vertical, pasos apilados.
 * - Sin dependencias nuevas; solo Tailwind + SVG inline.
 */

type ProcessStep = {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
};

const steps: ProcessStep[] = [
  {
    id: "descubrimiento",
    step: 1,
    title: "Descubrimiento",
    description:
      "Entiendo tu idea, objetivos y público para definir el alcance y los requisitos del proyecto.",
    icon: IconCompass,
  },
  {
    id: "diseño",
    step: 2,
    title: "Diseño UX/UI",
    description:
      "Dibujo bocetos y maquetas de baja y alta fidelidad enfocados en la experiencia de usuario.",
    icon: IconLayout,
  },
  {
    id: "desarrollo",
    step: 3,
    title: "Desarrollo",
    description:
      "Construyo el frontend y el backend con tecnologías modernas, rápidas y escalables.",
    icon: IconCode,
  },
  {
    id: "testing",
    step: 4,
    title: "Pruebas",
    description:
      "Valido funcionalidad, rendimiento y accesibilidad en distintos dispositivos y navegadores.",
    icon: IconCheck,
  },
  {
    id: "despliegue",
    step: 5,
    title: "Despliegue",
    description:
      "Pongo la aplicación en producción, configuro el dominio y hago el seguimiento inicial.",
    icon: IconRocket,
  },
];

const TOTAL_STEPS = steps.length;

/* ---------- Iconos SVG inline (sin dependencias) ---------- */
function IconCompass({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="12 2 15 22 9 22" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  );
}

function IconLayout({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="21" x2="9" y2="21" />
    </svg>
  );
}

function IconCode({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
      <line x1="12" y1="18" x2="12" y2="6" />
    </svg>
  );
}

function IconCheck({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconRocket({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12a8 8 0 0 1 8-8v8a8 8 0 0 0-8 8H4z" />
      <polyline points="12 2 12 14" />
      <path d="m4 12 2 6 4-4" />
    </svg>
  );
}

/* ---------- Paso individual de la línea de tiempo ---------- */
function ProcessStepItem({
  step,
  hacker,
  isLast,
}: {
  step: ProcessStep;
  hacker: boolean;
  isLast: boolean;
}) {
  return (
    <article className="relative flex flex-col gap-4">
      {/* Número del paso con contorno azul */}
      <div className="flex items-center gap-3">
        <span
          className="font-mono font-bold text-[2.5rem] text-transparent leading-none"
          style={{ WebkitTextStroke: `1.5px ${hacker ? "var(--primary-glow)" : "#60a5fa"}` }}
        >
          {String(step.step).padStart(2, "0")}
        </span>
        <step.icon className="h-5 w-5 text-primary-glow" />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-display font-bold text-lg leading-snug text-foreground group-hover:text-primary-glow transition-colors">
          {step.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
      </div>

      {/* Conector al siguiente paso (línea vertical/horizontal) */}
      {!isLast && (
        <div
          className={`absolute -inset-x-1/2 bottom-0 top-full w-[1px] ${
            hacker ? "bg-primary/20" : "bg-[#3b82f6]/20"
          }`}
          aria-hidden="true"
        />
      )}
    </article>
  );
}

export default function ProcessSection() {
  const { theme } = useTheme();
  const hacker = theme === "hacker";

  /* ---------- Estado reducido de movimiento ---------- */
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section
      id="proceso"
      className="relative mx-auto max-w-[1120px] px-5 py-24 md:px-6 md:py-32 overflow-x-hidden"
    >
      {/* Cuadrícula sutil de fondo */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      {/* Resplandor azul difuso detrás del contenido */}
      <div
        className={`absolute -top-24 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full blur-[140px] pointer-events-none ${
          hacker ? "bg-primary/15" : "bg-[#3b82f6]/20"
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10 text-center">
        {/* Etiqueta superior tipo píldora, igual que las otras secciones */}
        <span
          className={`inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 font-mono text-xs text-muted-foreground mb-8 ${
            !hacker ? "border-[#1c2742] bg-[#0e1426]/60 text-[#8b97b5]" : ""
          }`}
        >
          <span className="size-2 rounded-full bg-primary-glow shadow-glow" aria-hidden="true" />
          04 · proceso
        </span>

        <h2 className="mb-6 font-display font-bold text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05] tracking-tight text-foreground">
          Mi <span className="text-primary-glow">proceso</span> de trabajo
        </h2>

        <p className="mb-16 max-w-2xl mx-auto text-lg text-muted-foreground">
          Trabajo de forma estructurada para entregar productos web rápidos, limpios y escalables,
          sin saltarme ningún paso.
        </p>

        {/* Línea de tiempo */}
        <div
          className={`relative flex flex-col lg:flex-row gap-8 lg:gap-0 justify-center items-start lg:items-center ${
            reduced ? "opacity-100" : "opacity-0 animate-fade-up"
          }`}
          style={{
            animationDelay: reduced ? "0ms" : "200ms",
          }}
        >
          {steps.map((step, i) => (
            <ProcessStepItem
              key={step.id}
              step={step}
              hacker={hacker}
              isLast={i === TOTAL_STEPS - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
