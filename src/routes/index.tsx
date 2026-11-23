import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Download, Github, Linkedin, Mail, Code2, Database, Server } from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import portrait from "@/assets/ray-portrait.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RayDev — Full-Stack Developer | Portafolio" },
      { name: "description", content: "Soy Ray, desarrollador Full-Stack. Construyo productos web rápidos, limpios y escalables." },
      { property: "og:title", content: "RayDev — Full-Stack Developer" },
      { property: "og:description", content: "Productos web rápidos, limpios y escalables." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = ["Inicio", "Sobre mí", "Proyectos", "Stack", "Contacto"];

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-navy to-primary text-primary-foreground shadow-glow">R</span>
      Ray<span className="text-primary-glow">Dev</span>
    </a>
  );
}

function Index() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
      <div className="absolute -bottom-40 right-0 h-[500px] w-[500px] rounded-full bg-navy/60 blur-[120px]" />
      <ParticleField />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Logo />
        <nav className="glass hidden items-center gap-1 rounded-full px-2 py-1.5 md:flex">
          {nav.map((n, i) => (
            <a key={n} href="#" className={`rounded-full px-4 py-1.5 text-sm transition-colors ${i === 0 ? "bg-primary/20 text-primary-glow" : "text-muted-foreground hover:text-foreground"}`}>{n}</a>
          ))}
        </nav>
        <a href="#" className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition hover:border-primary">
          <Download className="h-4 w-4" /> CV
        </a>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-6 lg:grid-cols-2 lg:pt-10">
        <div className="animate-fade-up">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary-glow" /> Disponible para nuevos proyectos
          </span>
          <p className="mt-6 font-display text-xl text-muted-foreground md:text-2xl">
            Hola, soy <span className="font-semibold text-primary-glow">Ray</span> 👋
          </p>
          <h1 className="mt-2 font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            <span className="text-gradient">Full-Stack</span>
            <br />Developer
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Convierto ideas en productos web rápidos, limpios y escalables — del diseño de la interfaz hasta el servidor.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#" className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-glow transition hover:bg-primary-glow">
              Trabajemos juntos <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a href="#" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium transition hover:border-primary">Ver proyectos</a>
          </div>
          <div className="mt-10 flex items-center gap-6 border-t border-border pt-6">
            {[["3+", "Años de experiencia"], ["20+", "Proyectos"], ["100%", "Compromiso"]].map(([v, l]) => (
              <div key={l}>
                <div className="font-display text-2xl font-bold">{v}</div>
                <div className="text-xs text-muted-foreground">{l}</div>
              </div>
            ))}
            <div className="ml-auto flex gap-2">
              {[Github, Linkedin, Mail].map((I, i) => (
                <a key={i} href="#" aria-label="red social" className="glass grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition hover:text-primary-glow"><I className="h-4 w-4" /></a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-md animate-fade-up [animation-delay:.15s]">
          <div className="absolute inset-x-6 bottom-0 top-16 rounded-[2rem] border border-border bg-gradient-to-b from-secondary/70 to-card" />
          <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/40 blur-3xl" />
          <img src={portrait.url} alt="Ray, desarrollador Full-Stack" className="relative z-10 h-full w-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_80%,transparent)]" />
          {[
            { I: Code2, t: "Frontend", s: "React · TS", c: "left-0 top-28" },
            { I: Server, t: "Backend", s: "Node · APIs", c: "-right-2 top-1/2" },
            { I: Database, t: "Datos", s: "SQL · Cloud", c: "left-2 bottom-16" },
          ].map(({ I, t, s, c }, i) => (
            <div key={t} className={`glass animate-float absolute z-20 flex items-center gap-3 rounded-2xl px-4 py-3 ${c}`} style={{ animationDelay: `${i * 1.2}s` }}>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/20 text-primary-glow"><I className="h-4 w-4" /></span>
              <div><div className="text-sm font-semibold">{t}</div><div className="font-mono text-xs text-muted-foreground">{s}</div></div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
