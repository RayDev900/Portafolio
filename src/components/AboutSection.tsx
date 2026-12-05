import { Code2, Database, Rocket, Server, type LucideIcon } from "lucide-react";
import portrait from "@/assets/ray-portrait.png.asset.json";
import hacker from "@/assets/hacker-avatar.png.asset.json";
import { useTheme } from "@/components/ThemeProvider";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

const services: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Code2,
    title: "Interfaces rápidas",
    text: "React y Tailwind CSS, con diseños limpios, accesibles y listos para cualquier pantalla.",
  },
  {
    icon: Server,
    title: "APIs y backend",
    text: "Express, endpoints claros y la lógica donde debe estar, no en el navegador.",
  },
  {
    icon: Database,
    title: "Datos y despliegues",
    text: "Modelos, migraciones y despliegues que siguen funcionando el día después.",
  },
  {
    icon: Rocket,
    title: "Desarrollo impulsado con IA",
    text: "Claude, ChatGPT, OpenCode y otras herramientas de IA para acelerar el desarrollo y mejorar la calidad del código.",
  },
];

const steps = [
  ["01", "Entender", "Preguntar antes de escribir: qué problema resuelve y para quién."],
  ["02", "Diseñar", "Pantallas y datos primero, para no descubrir el problema al final."],
  ["03", "Construir", "Código legible y probado, con el stack que el proyecto necesita."],
  ["04", "Lanzar", "Despliegue, medidas y ajustes; y que cualquiera pueda mantenerlo."],
] as const;

function Reveal({
  inView,
  delay = 0,
  className,
  children,
}: {
  inView: boolean;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn("reveal", inView && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function AboutSection() {
  const { theme } = useTheme();
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section
      id="sobre-mi"
      className="hero-shell relative scroll-mt-24 overflow-hidden border-t border-border bg-background py-24 md:py-32"
    >
      <div className="bg-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="dev-light absolute -left-32 top-1/3 h-[520px] w-[520px] rounded-full bg-primary/15 blur-[150px]"
        aria-hidden="true"
      />

      <div ref={ref} className="relative mx-auto max-w-7xl px-6">
        <Reveal inView={inView}>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.32em] text-primary-glow">
            <span className="h-px w-8 bg-primary/60" /> 01 — Sobre mí
          </span>
          <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.06] tracking-tight md:text-6xl">
            Hago que las ideas <span className="text-gradient">se vuelvan producto</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* --- tarjeta de código --- */}
          <Reveal inView={inView} delay={120} className="lg:col-span-5">
            <div className="about-card glass overflow-hidden rounded-2xl">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary-glow/80" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">about-me.ts</span>
              </div>
              <code className="block overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
                <span className="block text-code-comment">
                  // about-me.ts — quién soy, en corto
                </span>
                <span className="block">
                  <span className="text-code-key">const</span>{" "}
                  <span className="text-foreground">ray</span>{" "}
                  <span className="text-muted-foreground">=</span>{" "}
                  <span className="text-muted-foreground">{"{"}</span>
                </span>
                <span className="block pl-5">
                  <span className="text-code-key">rol</span>
                  <span className="text-muted-foreground">:</span>{" "}
                  <span className="text-code-string">"Full-Stack Developer"</span>
                  <span className="text-muted-foreground">,</span>
                </span>
                <span className="block pl-5">
                  <span className="text-code-key">años</span>
                  <span className="text-muted-foreground">:</span>{" "}
                  <span className="text-code-number">3</span>
                  <span className="text-muted-foreground">,</span>
                </span>
                <span className="block pl-5">
                  <span className="text-code-key">stack</span>
                  <span className="text-muted-foreground">:</span>{" "}
                  <span className="text-muted-foreground">[</span>
                  <span className="text-code-string">"React"</span>
                  <span className="text-muted-foreground">,</span>{" "}
                  <span className="text-code-string">"Tailwind CSS"</span>
                  <span className="text-muted-foreground">,</span>
                </span>
                <span className="block pl-10">
                  <span className="text-code-string">"Node"</span>
                  <span className="text-muted-foreground">,</span>{" "}
                  <span className="text-code-string">"SQL"</span>
                  <span className="text-muted-foreground">],</span>
                </span>
                <span className="block pl-5">
                  <span className="text-code-key">foco</span>
                  <span className="text-muted-foreground">:</span>{" "}
                  <span className="text-code-string">"producto que se mantiene"</span>
                  <span className="text-muted-foreground">,</span>
                </span>
                <span className="block pl-5">
                  <span className="text-code-key">disponible</span>
                  <span className="text-muted-foreground">:</span>{" "}
                  <span className="text-code-key">true</span>
                  <span className="text-muted-foreground">,</span>
                </span>
                <span className="block">
                  <span className="text-muted-foreground">{"}"}</span>
                  <span className="text-muted-foreground">;</span>
                </span>
                <span className="mt-3 block text-code-comment">
                  // el resto, lo contamos tomando un café
                </span>
                <span className="block text-code-key">
                  export default <span className="terminal-cursor">ray</span>
                </span>
              </code>
            </div>

            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-border bg-card/40 p-4">
              <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full ring-2 ring-primary/40">
                <img
                  src={theme === "hacker" ? hacker.url : portrait.url}
                  alt={theme === "hacker" ? "Ray en modo hacker" : "Retrato de Ray"}
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_16%]"
                />
              </span>
              <div>
                <div className="font-display text-sm font-semibold">Ray · Full-Stack Developer</div>
                <div className="font-mono text-xs text-muted-foreground">
                  es / en · remoto · responde en 24 h
                </div>
              </div>
            </div>
          </Reveal>

          {/* --- bio, qué hago y cómo trabajo --- */}
          <div className="lg:col-span-7">
            <Reveal inView={inView} delay={200}>
              <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
                <p>
                  Soy <span className="font-medium text-foreground">Ray</span>.Todo empezó con una
                  idea: quería crear mi propio videojuego. Nunca lo terminé como lo imaginaba, pero
                  en el camino aprendí HTML, CSS y Python, y descubrí que lo que más me enganchaba
                  no era el juego, sino ver una idea convertirse en algo que otras personas pueden
                  usar.{" "}
                </p>
                <p>
                  Hoy soy desarrollador web y trabajo con React, Node.js, Python, SQL y Tailwind CSS
                  . Me gusta entender bien el problema antes de escribir código, y cuidar tanto cómo
                  funciona un producto como cómo se siente al usarlo: que sea claro, que cada
                  detalle visual tenga sentido y que pueda crecer sin romperse.
                </p>
                <p>
                  Trabajo con personas y pequeños negocios que tienen una idea o un proceso que
                  mejorar y necesitan a alguien que lo convierta en una web o aplicación que
                  funcione. Cuéntame qué necesitas:{" "}
                  <a
                    href="mailto:hola@raydev.com"
                    className="font-medium text-foreground underline underline-offset-4"
                  >
                    hola@raydev.com
                  </a>{" "}
                  y lo hablamos.
                </p>
              </div>
            </Reveal>

            <Reveal inView={inView} delay={300} className="mt-10">
              <h3 className="font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground">
                Qué hago
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {services.map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="glass group rounded-2xl p-5 transition-colors hover:border-primary/60"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary-glow transition-colors group-hover:bg-primary/25">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="mt-4 font-display text-base font-semibold">{title}</div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal inView={inView} delay={400} className="mt-10">
              <h3 className="font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground">
                Cómo trabajo
              </h3>
              <ol className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {steps.map(([n, title, text]) => (
                  <li key={n} className="border-l border-border pl-4">
                    <span className="font-mono text-xs text-primary-glow">{n}</span>
                    <div className="font-display text-base font-semibold">{title}</div>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
