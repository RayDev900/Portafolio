import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";

/*
 * Sección "Proyectos" — slider con animaciones profesionales para marca oscura/tecnológica.
 * - Layout, colores, tipografías y textos intactos respecto a la versión anterior.
 * - Solo propiedades baratas: transform, opacity, scale. Nada de layout animation.
 * - Sin dependencias nuevas.
 */

type Project = {
  id: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  liveUrl: string;
  repoUrl: string;
};

const projects: Project[] = [
  {
    id: "ecommerce-dashboard",
    title: "Dashboard de E-Commerce",
    description: "Panel de analítica en tiempo real con métricas de ventas, inventario y clientes.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1460925895917-afdbe82cdc85?w=1400&q=80",
    liveUrl: "https://example.com/proyecto/dashboard",
    repoUrl: "https://github.com/raydev/dashboard",
  },
  {
    id: "saas-landing",
    title: "Landing Page SaaS",
    description:
      "Sitio de conversión para producto software, optimizado en velocidad y accesibilidad.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1400&q=80",
    liveUrl: "https://example.com/proyecto/saas",
    repoUrl: "https://github.com/raydev/saas-landing",
  },
  {
    id: "task-api",
    title: "API de Gestión de Tareas",
    description: "API REST autenticada con endpoints de tareas, usuarios y reportes.",
    stack: ["Node", "PostgreSQL", "Docker"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=80",
    liveUrl: "https://example.com/proyecto/api",
    repoUrl: "https://github.com/raydev/task-api",
  },
];

const TOTAL = projects.length;

/* ---------- Valores de animación (ajustables al final del archivo) ---------- */
const ANIM = {
  // Duraciones en milisegundos
  exitMs: 200, // salida del proyecto anterior
  enterMs: 500, // entrada del nuevo proyecto
  staggerMs: 70, // diferencia entre elementos de texto escalonado
  imageMs: 700, // revelado de imagen
  sectionMs: 600, // entrada al hacer scroll
  odometerMs: 300, // cambio del contador odómetro
  // Distancias y límites
  slidePx: 20, // desplazamiento vertical de texto al entrar
  dragThresholdPx: 80, // umbral de arrastre para cambiar de proyecto
  tiltMaxDeg: 6, // inclinación máxima de la imagen al seguir el mouse
  progressHeight: "2px", // grosor del indicador de progreso
} as const;

type Dir = "next" | "prev";
type Phase = "idle" | "exiting" | "entering";

/* ---------- Iconos SVG inline (sin dependencias) ---------- */
function IconExternalLink({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function IconGithub({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.07 3.17 18.25 3.17 18.25c.053 0 .208 0 .237.099a.726.726 0 0 0 .272.071c.334.113.547.442.547.442c.418.609 1.04.773 1.376.617s.98-.196 1.32-.567c-.345-.325-.764-1.16-.28-1.439c1.112-.224 1.893-.33 2.438-.346.797-.239 1.29-.723 1.29-1.438 0-.264-.097-1.005-.15-1.457-.03-.071-.03-.141-.03-.141C7.8 8.597 7.16 7.31 7.16 7.31c-1.145-.415-2.167-1.39-2.167-1.39-1.218-.305-.664-.745.175-.807.435-.153.835-.145.835-.145c1.073.076 1.64.739 1.64 1.327 0 .338.135.647.321.873a1.37 1.37 0 0 0 .985.535c1.177.178 1.798.398 2.424.492s1.09-.241 1.33-.499c-.22-.6-.533-1.14-.88-1.584-0.97-0.436-1.826-0.693-2.09-0.988c0.175-0.246 0.39-0.538 0.67-0.841 0.054-0.116 0.092-0.236 0.092-0.362 0-0.85-0.572-1.548-1.432-1.951-0.462-0.139-0.91-0.216-1.424-0.194-0.511 0.022-0.994 0.145-1.268 0.441-0.274 0.297-0.421 0.659-0.421 1.029 0 0.422 0.145 0.826 0.397 1.115 0.298 0.349 0.69 0.577 1.133 0.688 0.019 0.257 0.098 0.491 0.216 0.669a1.12 1.12 0 0 0 0.697 0.404c0.398 0.088 0.803 0.059 1.195 0.028 0.791-0.062 1.593-0.191 2.348-0.416 0.113-0.05 0.227-0.108 0.341-0.163 0.398-0.216 0.781-0.475 1.117-0.776 0.727-0.636 1.307-1.349 1.741-2.106 0.421-0.744 0.615-1.573 0.615-2.448 0-0.873-0.287-1.691-0.812-2.326-0.526-0.636-1.267-0.997-2.07-1.196 0.657 0.113 1.295 0.323 1.946 0.627 0.225-0.271 0.364-0.585 0.364-0.932 0-0.644-0.352-1.171-0.943-1.391-0.591-0.221-1.289-0.344-2.003-0.344-0.951 0-1.809 0.256-2.504 0.677 0.743 0.166 1.323 0.493 1.666 0.887 0.343 0.393 0.572 0.853 0.691 1.335-0.024 0.062-0.052 0.122-0.081 0.182-0.297 0.547-0.927 0.89-1.632 0.89-0.044 0-0.087-0.006-0.131-0.015a0.73 0.73 0 0 0 -0.236 0.012c-0.157 0-0.312-0.018-0.464-0.051z" />
    </svg>
  );
}

function IconChevron({ dir, className = "" }: { dir: "left" | "right"; className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir === "left" ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
    </svg>
  );
}

/* ---------- Indicador de progreso fino ---------- */
function ProgressBar({ current }: { current: number }) {
  return (
    <div className="mb-6 flex items-center gap-2">
      <span className="font-mono text-[10px] text-muted-foreground">Progreso</span>
      <div
        className="h-[2px] flex-1 overflow-hidden rounded-full bg-border/50"
        role="progressbar"
        aria-label="Proyecto actual"
        aria-valuemin={1}
        aria-valuemax={TOTAL}
        aria-valuenow={current + 1}
      >
        {projects.map((_, i) => (
          <span
            key={i}
            className={`h-full flex-1 transition-colors duration-500 ease-out ${
              i <= current ? "bg-primary" : "bg-border/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------- Controles: anterior · 01 / 03 · siguiente ---------- */
function NavControls({
  current,
  onPrev,
  onNext,
  hacker,
}: {
  current: number;
  onPrev: () => void;
  onNext: () => void;
  hacker: boolean;
}) {
  const btnCircle = hacker
    ? "size-10 rounded-full border border-border bg-card/60 text-foreground flex items-center justify-center transition motion-reduce:duration-0 hover:border-primary hover:-translate-y-[2px] active:scale-95 motion-reduce:hover:translate-y-0"
    : "size-10 rounded-full border border-[#1c2742] bg-[#0e1426]/60 text-[#f1f5ff] flex items-center justify-center transition motion-reduce:duration-0 hover:border-[#3b82f6] hover:-translate-y-[2px] active:scale-95 motion-reduce:hover:translate-y-0";

  const btnNext = hacker
    ? "size-10 rounded-[8px] bg-primary text-primary-foreground shadow-glow flex items-center justify-center transition motion-reduce:duration-0 hover:bg-primary-glow hover:shadow-[0_0_35px_rgba(59,130,246,0.6)]"
    : "size-10 rounded-[8px] bg-[#3b82f6] text-[#060a14] shadow-[0_0_28px_rgba(59,130,246,0.45)] flex items-center justify-center transition motion-reduce:duration-0 hover:bg-[#60a5fa] hover:shadow-[0_0_35px_rgba(59,130,246,0.6)]";

  return (
    <div className="flex items-center gap-3 justify-center lg:justify-end relative mx-auto mt-6 z-20 lg:absolute lg:right-4 lg:bottom-4 lg:mx-0 lg:mt-0">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Proyecto anterior"
        className={`group ${btnCircle}`}
      >
        <IconChevron
          dir="left"
          className="h-5 w-5 transition-transform duration-200 group-hover:-translate-x-2"
        />
      </button>
      <span className="font-mono text-xs text-muted-foreground">
        {String(current + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
      </span>
      <button
        type="button"
        onClick={onNext}
        aria-label="Proyecto siguiente"
        className={`group ${btnNext}`}
      >
        <IconChevron
          dir="right"
          className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-2"
        />
      </button>
    </div>
  );
}

/* ---------- Columna izquierda: número, título, stack, enlaces ---------- */
function ProjectContent({
  project,
  index,
  entering,
  hacker,
}: {
  project: Project;
  index: number;
  entering: boolean;
  hacker: boolean;
}) {
  const [flashed, setFlashed] = useState(false);

  useEffect(() => {
    if (!entering) return;
    setFlashed(true);
    const t = setTimeout(() => setFlashed(false), 500);
    return () => clearTimeout(t);
  }, [entering]);

  const strokeColor = hacker ? "var(--primary-glow)" : "#60a5fa";

  return (
    <div className="space-y-6">
      {/* Etiqueta superior tipo píldora, igual que la sección "Sobre mí" */}
      <span
        className={`
          inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 font-mono text-xs text-muted-foreground
          ${!hacker ? "border-[#1c2742] bg-[#0e1426]/60 text-[#8b97b5]" : ""}
          transition-all duration-[600ms] ease-out
          ${entering ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
        `}
        style={{ transitionDelay: "0ms" }}
      >
        <span
          className={`size-2 rounded-full bg-primary-glow shadow-glow ${!hacker ? "bg-[#60a5fa] shadow-[0_0_8px_rgba(96,165,250,0.6)]" : ""}`}
          aria-hidden="true"
        />
        02 · proyectos
      </span>

      {/* Número grande con contorno, encima del título */}
      <span
        className="font-mono font-bold text-[7rem] text-transparent leading-none transition-all duration-500 ease-out"
        style={{
          WebkitTextStroke: `1.5px ${strokeColor}`,
          transform: entering && !flashed ? "scale(1.1)" : "scale(1)",
          opacity: entering && !flashed ? 0.6 : 1,
          transitionDelay: "100ms",
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="space-y-2">
        <h3
          className="font-display font-bold text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05] tracking-tight text-foreground transition-all duration-500 ease-out"
          style={{
            transform: entering ? `translateY(${ANIM.slidePx}px)` : "translateY(0)",
            opacity: entering ? 0 : 1,
            transitionDelay: "200ms",
          }}
        >
          {project.title}
        </h3>
        <p
          className="font-mono text-muted-foreground text-sm leading-relaxed transition-all duration-500 ease-out"
          style={{
            transform: entering ? `translateY(${ANIM.slidePx}px)` : "translateY(0)",
            opacity: entering ? 0 : 1,
            transitionDelay: "270ms",
          }}
        >
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.stack.map((tag, i) => (
            <span
              key={tag}
              className={`
                rounded-md border border-border/50 bg-card/40 px-2.5 py-1 font-mono text-[11px]
                ${hacker ? "text-primary-glow" : "text-[#60a5fa]"}
                ${!hacker ? "border-[#1c2742]/50 bg-[#0e1426]/40" : ""}
                transition-all duration-200 ease-out
                hover:border-primary hover:bg-primary/10
                ${hacker ? "hover:text-primary hover:bg-primary/10" : ""}
              `}
              style={{
                transform: entering ? `translateY(${ANIM.slidePx}px)` : "translateY(0)",
                opacity: entering ? 0 : 1,
                transitionDelay: `${340 + i * ANIM.staggerMs}ms`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Línea divisoria fina que crece de izquierda a derecha */}
        <div
          className={`h-[1px] border-t border-border/40 transition-all duration-700 ease-out ${
            !hacker ? "border-[#1c2742]/40" : ""
          }`}
          style={{
            width: entering ? "0%" : "100%",
            transitionDelay: "500ms",
          }}
        />

        <div className="flex items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver proyecto en vivo"
            className={`
              size-10 rounded-full border border-border bg-card/60 text-foreground
              flex items-center justify-center transition motion-reduce:duration-0
              hover:border-primary hover:-translate-y-[2px] active:scale-95
              ${!hacker ? "border-[#1c2742] bg-[#0e1426]/60 text-[#f1f5ff] hover:border-[#3b82f6]" : ""}
              motion-reduce:hover:translate-y-0
            `}
            style={{
              transform: entering ? `translateY(${ANIM.slidePx}px)` : "translateY(0)",
              opacity: entering ? 0 : 1,
              transitionDelay: "600ms",
            }}
          >
            <IconExternalLink className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1" />
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver repositorio en GitHub"
            className={`
              size-10 rounded-full border border-border bg-card/60 text-foreground
              flex items-center justify-center transition motion-reduce:duration-0
              hover:border-primary hover:-translate-y-[2px] active:scale-95
              ${!hacker ? "border-[#1c2742] bg-[#0e1426]/60 text-[#f1f5ff] hover:border-[#3b82f6]" : ""}
              motion-reduce:hover:translate-y-0
            `}
            style={{
              transform: entering ? `translateY(${ANIM.slidePx}px)` : "translateY(0)",
              opacity: entering ? 0 : 1,
              transitionDelay: "600ms",
            }}
          >
            <IconGithub className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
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

  /* ---------- Cliente y dispositivo táctil (solo en navegador) ---------- */
  useEffect(() => {
    setIsClient(true);
    setIsTouch("ontouchstart" in window);
  }, []);

  /* ---------- Estado del slider ---------- */
  const [activeIndex, setActiveIndex] = useState(0); // índice de destino (clic / tecla / swipe)
  const [displayedIndex, setDisplayedIndex] = useState(0); // índice renderizado
  const [phase, setPhase] = useState<Phase>("idle"); // idle | exiting | entering
  const [dir, setDir] = useState<Dir | null>(null);
  const [textReady, setTextReady] = useState(false); // permite animar entrada del bloque de texto
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  /* ---------- Navegación circular ---------- */
  const go = useCallback(
    (step: 1 | -1) => {
      if (phase !== "idle") return;
      clearTimer();
      const next = (activeIndex + step + TOTAL) % TOTAL;
      setDir(step === 1 ? "next" : "prev");
      setActiveIndex(next);
      setPhase("exiting");
      setTextReady(false);
      timerRef.current = setTimeout(() => {
        setDisplayedIndex(next);
        setPhase("entering");
        timerRef.current = setTimeout(() => {
          setPhase("idle");
          setDir(null);
          setTextReady(true);
        }, ANIM.enterMs);
      }, ANIM.exitMs);
    },
    [activeIndex, phase],
  );

  /* ---------- Teclado ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  /* ---------- Swipe táctil y arrastre con mouse sobre la imagen ---------- */
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<{ x: number } | null>(null);
  const dragCurrent = useRef(0);

  const onDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    const clientX = "touches" in e ? e.touches[0]?.clientX : e.clientX;
    if (clientX === undefined) return;
    dragStart.current = { x: clientX };
    dragCurrent.current = 0;
  };
  const onDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!dragStart.current) return;
    const clientX = "touches" in e ? e.touches[0]?.clientX : e.clientX;
    if (clientX === undefined) return;
    dragCurrent.current = clientX - dragStart.current.x;
  };
  const onDragEnd = useCallback(() => {
    if (!dragStart.current) return;
    const dx = dragCurrent.current;
    dragStart.current = null;
    dragCurrent.current = 0;
    if (dx < -ANIM.dragThresholdPx) go(1);
    else if (dx > ANIM.dragThresholdPx) go(-1);
  }, [go]);

  const onMouseDown = (e: React.MouseEvent) => onDragStart(e);
  const onMouseMove = (e: React.MouseEvent) => onDragMove(e);
  const onMouseUp = onDragEnd;
  const onMouseLeave = onDragEnd;

  useEffect(() => {
    const el = imageWrapperRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const clientX = e.clientX;
      if (!dragStart.current) return;
      dragCurrent.current = clientX - dragStart.current.x;
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseup", onDragEnd);
    el.addEventListener("mouseleave", onDragEnd);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseup", onDragEnd);
      el.removeEventListener("mouseleave", onDragEnd);
    };
  }, [onDragEnd]);

  useEffect(() => {
    const el = sectionRef.current;
    let startX = 0;
    const onStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      startX = touch.clientX;
    };
    const onEnd = (e: TouchEvent) => {
      const touch = e.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - startX;
      if (dx > ANIM.dragThresholdPx) go(-1);
      else if (dx < -ANIM.dragThresholdPx) go(1);
    };
    el?.addEventListener("touchstart", onStart, { passive: true });
    el?.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el?.removeEventListener("touchstart", onStart);
      el?.removeEventListener("touchend", onEnd);
    };
  }, [go]);

  const onTouchStartHandler = (e: React.TouchEvent<HTMLDivElement>) => onDragStart(e);
  const onTouchMoveHandler = (e: React.TouchEvent<HTMLDivElement>) => onDragMove(e);
  const onTouchEndHandler = () => onDragEnd();

  /* ---------- Entrada de la sección al scroll (una sola vez) ---------- */
  const [sectionVisible, setSectionVisible] = useState(false);
  useEffect(() => {
    const el = sectionRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !sectionVisible) {
            setSectionVisible(true);
            if (el) observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 },
    );
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [sectionVisible]);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isTouch, setIsTouch] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    if (isTouch || reduced) return;
    const el = tiltRef.current;
    const onMove = (e: MouseEvent) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      setTilt({ x: dy * ANIM.tiltMaxDeg, y: -dx * ANIM.tiltMaxDeg });
    };
    const onLeave = () => setTilt({ x: 0, y: 0 });
    el?.addEventListener("mousemove", onMove);
    el?.addEventListener("mouseleave", onLeave);
    return () => {
      el?.removeEventListener("mousemove", onMove);
      el?.removeEventListener("mouseleave", onLeave);
    };
  }, [isTouch, reduced]);

  /* ---------- Pre-carga de la siguiente imagen ---------- */
  useEffect(() => {
    const nextIndex = (activeIndex + 1) % TOTAL;
    const next = projects[nextIndex];
    if (!next) return;
    const img = new Image();
    img.src = next.image;
    return () => {
      img.src = "";
    };
  }, [activeIndex]);

  /* ---------- Datos renderizados ---------- */
  const project = projects[displayedIndex];
  if (!project) return null;

  const entering = phase === "entering";
  const exiting = phase === "exiting";

  /* Clases de salida / entrada del bloque de texto (sin pisarse) */
  const textSlide = exiting
    ? dir === "next"
      ? "-translate-x-full opacity-0"
      : "translate-x-full opacity-0"
    : entering && !textReady
      ? dir === "next"
        ? "translate-x-full opacity-0"
        : "-translate-x-full opacity-0"
      : "opacity-100 translate-x-0";

  /* Revelado de la imagen: escala 106% -> 100% al entrar, sale al revés */
  const imageScale = exiting
    ? "scale-106 opacity-0 translate-x-4"
    : "scale-100 opacity-100 translate-x-0";

  /* Intensificación del resplandor durante el cambio */
  const glowOpacity = exiting || entering ? "opacity-60" : "opacity-20";
  const glowScale = exiting || entering ? "scale-110" : "scale-100";

  return (
    <section
      id="proyectos"
      ref={sectionRef}
      className="relative mx-auto max-w-[1120px] px-5 py-16 md:px-6 md:py-24 overflow-x-hidden"
    >
      {/* Lectura de pantalla: anuncia el proyecto activo */}
      <span className="sr-only" aria-live="polite">
        Proyecto {displayedIndex + 1} de {TOTAL}: {project.title}
      </span>

      {/* Fondo de marca y cuadrícula sutil (líneas cada 48px) */}
      <div className="absolute inset-0 -z-10 bg-background" />
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, ${hacker ? "color-mix(in oklab, var(--primary) 6%, transparent)" : "rgba(59,130,246,0.06)"} 1px, transparent 1px), linear-gradient(to bottom, ${hacker ? "color-mix(in oklab, var(--primary) 6%, transparent)" : "rgba(59,130,246,0.06)"} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      {/* Indicador de progreso */}
      <div className="mx-auto max-w-[1120px] px-5">
        <ProgressBar current={displayedIndex} />
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Imagen: móvil arriba · escritorio derecha (~55 %) */}
        <div
          ref={tiltRef}
          className="order-1 lg:order-2 lg:col-span-7 relative group"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseLeave}
          onTouchStart={onTouchStartHandler}
          onTouchMove={onTouchMoveHandler}
          onTouchEnd={onTouchEndHandler}
        >
          {/* Resplandor azul difuso detrás de la captura */}
          <div
            className={`absolute -right-6 -bottom-6 lg:-right-10 lg:-bottom-14 h-[360px] w-[360px] lg:h-[520px] lg:w-[520px] rounded-full blur-[120px] pointer-events-none transition-all duration-700 ease-out ${hacker ? "bg-primary/20" : "bg-[#3b82f6]/20"} ${glowOpacity} ${glowScale}`}
            aria-hidden="true"
          />

          <div
            ref={imageWrapperRef}
            key={project.id}
            className="relative overflow-hidden rounded-[24px]"
          >
            <img
              src={project.image}
              alt={`Captura de ${project.title}`}
              loading="lazy"
              decoding="async"
              className={`relative z-10 aspect-video object-cover border border-border transition-all duration-[700ms] ease-out ${hacker ? "shadow-glow" : "border-[#1c2742] shadow-[0_0_40px_rgba(59,130,246,0.25)]"} ${imageScale}`}
              style={{
                transform: reduced
                  ? ""
                  : `translateX(${dragCurrent.current}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: reduced
                  ? "opacity 200ms"
                  : "transform 700ms ease-out, opacity 700ms ease-out",
              }}
            />
          </div>

          <NavControls
            current={displayedIndex}
            onPrev={() => go(-1)}
            onNext={() => go(1)}
            hacker={hacker}
          />
        </div>

        {/* Texto y enlaces: móvil abajo · escritorio izquierda (~45 %) */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <div
            className={`relative transition-all duration-[500ms] ease-out ${textSlide}`}
            key={project.id}
          >
            <ProjectContent
              project={project}
              index={displayedIndex}
              entering={entering}
              hacker={hacker}
            />
          </div>
        </div>
      </div>

      {/* ================================================================
         CARDS INDEPENDIENTES — debajo del carrusel
         ================================================================ */}
      <section id="proyectos-cards" className="mt-20 px-5 md:px-6 overflow-x-hidden">
        <div className="mx-auto max-w-[1120px]">
          <span
            className={`inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 font-mono text-xs text-muted-foreground ${!hacker ? "border-[#1c2742] bg-[#0e1426]/60 text-[#8b97b5]" : ""}`}
          >
            <span className="size-2 rounded-full bg-primary-glow shadow-glow" aria-hidden="true" />
            Ver todos los proyectos
          </span>
          <h2
            className={`mt-4 mb-12 font-display font-bold text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05] tracking-tight text-foreground`}
          >
            Explora cada proyecto <span className="text-primary-glow">en detalle</span>
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} hacker={hacker} />
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}

/* ---------- Card independiente de cada proyecto ---------- */
function ProjectCard({
  project,
  index,
  hacker,
}: {
  project: Project;
  index: number;
  hacker: boolean;
}) {
  return (
    <article
      className={`
        group relative rounded-[20px] border border-border bg-card/85 backdrop-blur-md overflow-hidden
        transition-all duration-300 ease-out
        hover:border-primary hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]
        ${!hacker ? "border-[#1c2742] hover:border-[#3b82f6]" : ""}
      `}
    >
      {/* Imagen de la card */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={`Captura de ${project.title}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Resplandor sobre la imagen al hacer hover */}
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
            hacker ? "from-primary/40" : "from-blue-500/20"
          }`}
          aria-hidden="true"
        />
      </div>

      <div className="p-6">
        {/* Etiqueta número */}
        <span className="inline-flex items-center gap-1.5 mb-3 font-mono text-[11px] text-primary-glow">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h3 className="mb-2 font-display font-bold text-xl leading-snug text-foreground group-hover:text-primary-glow transition-colors">
          {project.title}
        </h3>

        <p className="mb-4 text-sm text-muted-foreground line-clamp-2">{project.description}</p>

        {/* Stack tecnológico */}
        <div className="mb-5 flex flex-wrap gap-2">
          {project.stack.map((tag) => (
            <span
              key={tag}
              className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] transition-colors duration-200 border-border/50 text-muted-foreground bg-card/40 hover:border-primary hover:bg-primary/10 hover:text-primary-glow ${!hacker ? "text-[#60a5fa] border-[#1c2742]/50 bg-[#0e1426]/40 hover:text-[#60a5fa]" : ""}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Enlaces: ver proyecto y repositorio */}
        <div className="flex items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver proyecto en vivo"
            className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 font-mono text-xs font-medium transition-all duration-200 border-border text-muted-foreground bg-card/60 hover:border-primary hover:text-primary hover:-translate-y-1 hover:shadow-glow ${!hacker ? "border-[#1c2742] text-[#f1f5ff] hover:border-[#3b82f6] hover:text-[#3b82f6]" : ""}`}
          >
            Ver proyecto
            <IconExternalLink className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver repositorio en GitHub"
            className={`size-10 rounded-lg border border-border bg-card/60 text-muted-foreground flex items-center justify-center transition-all duration-200 hover:border-primary hover:text-primary hover:shadow-glow ${!hacker ? "border-[#1c2742] hover:border-[#3b82f6] hover:text-[#3b82f6]" : ""}`}
          >
            <IconGithub className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
