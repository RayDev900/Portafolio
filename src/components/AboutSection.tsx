import { Code2, Database, Server, type LucideIcon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

type Stat = { value: string; label: string };
type Skill = { icon: LucideIcon; title: string; text: string; tags: string[] };
type Step = { date: string; title: string; text: string };

const stats: Stat[] = [
  { value: "3+", label: "Años de experiencia" },
  { value: "20+", label: "Proyectos" },
  { value: "100%", label: "Compromiso" },
];

const skills: Skill[] = [
  {
    icon: Code2,
    title: "Frontend",
    text: "Interfaces rápidas, accesibles y con atención al detalle.",
    tags: ["React", "TS", "Tailwind"],
  },
  {
    icon: Server,
    title: "Backend",
    text: "APIs seguras y mantenibles, listas para escalar.",
    tags: ["Node", "REST", "Auth"],
  },
  {
    icon: Database,
    title: "Datos",
    text: "Modelado, consultas eficientes y despliegue en la nube.",
    tags: ["SQL", "Cloud", "Git"],
  },
];

const timeline: Step[] = [
  {
    date: "2024 — Actualidad",
    title: "Full-Stack Developer",
    text: "Proyectos web completos, del diseño al despliegue.",
  },
  {
    date: "2023",
    title: "Desarrollador Frontend",
    text: "Interfaces con React y consumo de APIs.",
  },
  {
    date: "2022",
    title: "Inicio en programación",
    text: "Primeros proyectos y fundamentos de la web.",
  },
];

// Tokens semánticos: el mismo componente cambia de paleta con data-theme.
const card = "rounded-[18px] border border-border bg-card/85 backdrop-blur-md";
const iconBox = "grid place-items-center rounded-[10px] bg-primary/15 text-primary-glow";
const chipPos = ["top-2 left-0", "top-[46%] right-0 md:-right-2.5", "bottom-2 left-2.5"];

export default function AboutSection() {
  const { theme } = useTheme();
  const hacker = theme === "hacker";

  return (
    <section
      id="sobre-mi"
      className="relative mx-auto max-w-[1120px] px-5 py-16 text-foreground md:px-6 md:py-24"
    >
      {/* Fondos: solo cambia la capa visible según el tema, como en el hero. */}
      <div
        aria-hidden="true"
        className="dev-light pointer-events-none absolute -top-24 left-1/2 -z-10 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="hacker-radial pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="hacker-scanlines pointer-events-none absolute inset-0 -z-10"
      />

      <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs text-muted-foreground">
        <i className="size-[7px] rounded-full bg-primary-glow shadow-glow" /> 01 · sobre mí
        {hacker && (
          <span className="terminal-cursor" aria-hidden="true">
            _
          </span>
        )}
      </span>

      <h2 className="mb-6 mt-5 text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-tight">
        {hacker && (
          <span className="text-primary-glow" aria-hidden="true">
            &gt;{" "}
          </span>
        )}
        Desarrollo con <span className="text-primary-glow">propósito</span>,<br />
        no solo con código.
      </h2>

      <div className="grid items-start gap-14 md:grid-cols-[1.1fr_0.9fr]">
        {/* Texto */}
        <div className="space-y-4 text-lg text-muted-foreground [&_b]:font-medium [&_b]:text-foreground">
          <p>
            Soy <b>Ray</b>, desarrollador Full-Stack apasionado por convertir ideas en productos web{" "}
            <b>rápidos, limpios y escalables</b>.
          </p>
          <p>
            Trabajo de punta a punta: diseño la interfaz con <b>React y TypeScript</b>, construyo
            APIs con <b>Node</b> y estructuro los datos en <b>SQL y la nube</b>. Me importa el
            detalle visual tanto como el rendimiento.
          </p>
          <p>
            Cuando no estoy programando, estoy aprendiendo algo nuevo o puliendo mis proyectos
            personales.
          </p>

          <div className="!mt-8 flex gap-6 border-t border-border pt-6 md:gap-9">
            {stats.map((s) => (
              <div key={s.label}>
                <strong className="block text-3xl text-foreground">{s.value}</strong>
                <small className="text-sm">{s.label}</small>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2 text-[0.95rem]">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-medium text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:bg-primary-glow"
            >
              Trabajemos juntos →
            </a>
            <a
              href="/cv.pdf"
              download
              className="glass inline-flex items-center rounded-full px-6 py-3.5 font-medium transition hover:-translate-y-0.5 hover:border-primary"
            >
              Descargar CV
            </a>
          </div>
        </div>

        {/* Visual */}
        <div className="relative grid min-h-[440px] place-items-center">
          <div className="absolute size-[300px] rounded-full border border-border shadow-glow md:size-[380px]" />

          <div className={`${card} relative w-[260px] px-8 py-9 text-center`}>
            <div className="relative mx-auto mb-[18px] size-[92px]">
              <img
                src="/avatar.png"
                alt={hacker ? "" : "Ray, desarrollador Full-Stack"}
                aria-hidden={hacker}
                loading="lazy"
                decoding="async"
                className="avatar-layer avatar-dev absolute inset-0 size-full rounded-3xl object-contain object-bottom"
              />
              <img
                src="/hacker-avatar.png"
                alt={hacker ? "Ray en modo hacker" : ""}
                aria-hidden={!hacker}
                loading="lazy"
                decoding="async"
                className="avatar-layer avatar-dark absolute inset-0 size-full rounded-3xl object-contain object-bottom"
              />
            </div>
            <h3 className="text-2xl font-bold">Ray</h3>
            <p className="mb-[18px] mt-1 font-mono text-sm text-primary-glow">
              Full-Stack Developer
            </p>
            <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
              <i className="size-[7px] rounded-full bg-primary-glow" /> Disponible para nuevos
              proyectos
            </div>
          </div>

          {skills.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className={`${card} ${chipPos[i]} absolute flex animate-float items-center gap-3 px-4 py-3 text-sm font-medium motion-reduce:animate-none`}
                style={{ animationDelay: `${-i * 1.5}s` }}
              >
                <span className={`${iconBox} size-[38px]`}>
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  {s.title}
                  <small className="block font-mono text-[11px] font-normal text-muted-foreground">
                    {s.tags.slice(0, 2).join(" · ")}
                  </small>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tarjetas de habilidades */}
      <div className="mt-16 grid gap-4 md:grid-cols-3">
        {skills.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className={`${card} p-6`}>
              <span className={`${iconBox} mb-4 size-[42px]`}>
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <h3 className="mb-1.5 text-lg font-semibold">{s.title}</h3>
              <p className="text-[0.95rem] text-muted-foreground">{s.text}</p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-border px-2.5 py-1 font-mono text-[11.5px] text-primary-glow"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Recorrido */}
      <div className="mt-16">
        <h3 className="mb-6 text-xl font-semibold">Mi recorrido</h3>
        <div className="ml-1.5 border-l border-border">
          {timeline.map((t) => (
            <div
              key={t.title}
              className="relative pb-7 pl-7 before:absolute before:-left-[5px] before:top-1.5 before:size-[9px] before:rounded-full before:bg-primary before:shadow-glow before:content-['']"
            >
              <time className="font-mono text-xs text-primary-glow">{t.date}</time>
              <h4 className="mb-1 mt-0.5 text-[1.05rem] font-medium">{t.title}</h4>
              <p className="text-[0.95rem] text-muted-foreground">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
