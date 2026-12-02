import { useState, useRef, useEffect } from "react";

/*
 * Sección "Preguntas frecuentes" — acordeón con animaciones suaves.
 * - Diseño coherente con la identidad de marca (oscuro, tecnológico, azul).
 * - Se adapta al tema activo (dev / hacker) usando tokens semánticos de Tailwind.
 * - Sin dependencias nuevas; solo React + Tailwind + SVG inline.
 * - Accesible: aria-expanded, role, tabindex y soporte para teclado.
 */

type FAQ = {
  id: string;
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    id: "proyectos",
    question: "¿Qué tipo de proyectos desarrollas?",
    answer:
      "Desarrollo productos web full-stack: interfaces con React y TypeScript, APIs con Node.js, bases de datos SQL y despliegues en la nube. Desde landing pages y sitios SaaS hasta dashboards de analítica y APIs REST autenticadas.",
  },
  {
    id: "desde-cero",
    question: "¿Puedo desarrollar una aplicación desde cero?",
    answer:
      "Sí. Acompaño todo el proceso: descubrimiento, diseño UX/UI, desarrollo, pruebas y despliegue. Trabajo de punta a punta para entregar productos rápidos, limpios y escalables, sin saltarme ningún paso.",
  },
  {
    id: "disponible",
    question: "¿Estás disponible para oportunidades laborales?",
    answer:
      "Sí, estoy abierto a propuestas laborales y colaboraciones. Puedes contactarme desde la sección de contacto o escribirme directamente para conversar sobre tu proyecto.",
  },
  {
    id: "remoto",
    question: "¿Estás abierto a trabajar remotamente?",
    answer:
      "Sí. Trabajo de forma remota y me adapto a diferentes husos horarios y herramientas de colaboración asíncrona. La distancia no es un impedimento para entregar un buen producto.",
  },
];

/* ---------- Ícono de chevron (gira al abrir) ---------- */
function Chevron({ open, className = "" }: { open: boolean; className?: string }) {
  return (
    <svg
      className={`transition-transform duration-300 ease-out ${open ? "rotate-180" : ""} ${className}`}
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
      <polyline points="18 6 12 12 6 6" />
    </svg>
  );
}

/* ---------- Ítem de acordeón ---------- */
function FAQItem({ faq, index }: { faq: FAQ; index: number }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const [panelHeight, setPanelHeight] = useState(0);

  /* Medir la altura real del panel para animar max-height */
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const content = panel.firstElementChild as HTMLElement | null;
    setPanelHeight(open ? (content ? content.scrollHeight : 0) : 0);
  }, [open]);

  return (
    <article className="group relative rounded-[18px] border border-border bg-card/85 backdrop-blur-md overflow-hidden transition-all duration-300 ease-out hover:border-primary hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]">
      {/* Botón: pregunta */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={`faq-panel-${faq.id}`}
        className="flex w-full items-center justify-between gap-4 p-6 text-left text-foreground"
      >
        <div className="flex items-center gap-3">
          <span
            className="font-mono font-bold text-[1.5rem] text-transparent leading-none"
            style={{ WebkitTextStroke: `1.5px var(--primary-glow)` }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display font-semibold text-lg leading-snug group-hover:text-primary-glow transition-colors">
            {faq.question}
          </h3>
        </div>
        <Chevron
          open={open}
          className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors"
        />
      </button>

      {/* Panel: respuesta (animado con max-height) */}
      <div
        ref={panelRef}
        id={`faq-panel-${faq.id}`}
        role="region"
        aria-labelledby={`faq-${faq.id}`}
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{
          maxHeight: open ? panelHeight : 0,
          opacity: open ? 1 : 0,
        }}
      >
        <div className="border-t border-border/40 pt-5 pb-6 px-6">
          <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
        </div>
      </div>
    </article>
  );
}

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="relative mx-auto max-w-[1120px] px-5 py-16 md:px-6 md:py-24 overflow-x-hidden"
    >
      {/* Etiqueta superior tipo píldora, igual que las otras secciones */}
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 font-mono text-xs text-muted-foreground mb-10">
        <span className="size-2 rounded-full bg-primary-glow shadow-glow" aria-hidden="true" />
        05 · preguntas frecuentes
      </span>

      <h2 className="mb-6 font-display font-bold text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05] tracking-tight text-foreground">
        Preguntas <span className="text-primary-glow">frecuentes</span>
      </h2>

      <p className="mb-16 max-w-2xl mx-auto text-lg text-muted-foreground">
        Respuestas rápidas sobre cómo trabajo, qué desarrollo y cómo podemos colaborar.
      </p>

      {/* Acordeones */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        {faqs.map((faq, i) => (
          <FAQItem key={faq.id} faq={faq} index={i} />
        ))}
      </div>
    </section>
  );
}
