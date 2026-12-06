import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Lightbulb, Target } from "lucide-react";

import { useTheme } from "@/components/ThemeProvider";
import { GithubLogo } from "@/components/GithubLogo";
import { TechLogo, techIdFromName } from "@/components/TechLogo";
import { getNextProject, getProject } from "@/data/projects";

export const Route = createFileRoute("/proyectos/$slug")({
  head: ({ params }) => {
    const project = getProject(params.slug);
    return {
      meta: [
        {
          title: project ? `${project.title} | RayDev` : "Proyecto no encontrado | RayDev",
        },
        {
          name: "description",
          content: project?.description ?? "Proyecto del portafolio de RayDev.",
        },
        { property: "og:title", content: project?.title ?? "Proyecto no encontrado" },
        { property: "og:description", content: project?.description ?? "" },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { slug } = Route.useParams();
  const project = getProject(slug);
  const { theme } = useTheme();

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-5">
        <div className="max-w-md text-center">
          <h1 className="font-display text-4xl font-bold text-foreground">
            Proyecto no encontrado
          </h1>
          <p className="mt-3 text-muted-foreground">
            Esa página no existe o el proyecto ya no está disponible.
          </p>
          <Link
            to="/"
            hash="proyectos"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-glow transition hover:bg-primary-glow"
          >
            <ArrowLeft className="h-4 w-4" /> Ver todos los proyectos
          </Link>
        </div>
      </main>
    );
  }

  const hacker = theme === "hacker";
  const next = getNextProject(project.id);

  const pillClass = `glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs text-muted-foreground ${
    !hacker ? "border-[#1c2742] bg-[#0e1426]/60 text-[#8b97b5]" : ""
  }`;

  const buttonClass =
    "inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-medium transition hover:border-primary hover:shadow-glow";

  return (
    <main className="hero-shell relative min-h-screen overflow-hidden bg-background">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className={`dev-light absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full blur-[140px] ${hacker ? "opacity-0" : "bg-primary/20"}`}
        aria-hidden="true"
      />
      <div className="hacker-radial pointer-events-none absolute inset-0" aria-hidden="true" />

      <article className="relative z-10 mx-auto max-w-5xl px-5 py-16 md:px-6 md:py-24">
        <Link
          to="/"
          hash="proyectos"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition hover:text-primary-glow"
        >
          <ArrowLeft className="h-4 w-4" /> Volver a proyectos
        </Link>

        <header className="mt-10 animate-fade-up">
          <span className={pillClass}>
            <span className="size-2 rounded-full bg-primary-glow shadow-glow" aria-hidden="true" />
            {project.category} · {project.year}
          </span>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,7vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-gradient">
            {project.title}
          </h1>
          <p className="mt-4 font-display text-xl text-primary-glow md:text-2xl">
            {project.subtitle}
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonClass} bg-primary text-primary-foreground shadow-glow hover:bg-primary-glow`}
            >
              Ver en vivo <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              <GithubLogo className="h-4 w-4" /> Repositorio
            </a>
          </div>
        </header>

        <div className="mt-12 overflow-hidden rounded-[24px] border border-border bg-card/40 shadow-glow">
          <img
            src={project.image}
            alt={`Captura de ${project.title}`}
            loading="eager"
            decoding="async"
            className="aspect-video w-full object-cover"
          />
        </div>

        <section className="mt-16" aria-labelledby="overview-title">
          <h2 id="overview-title" className="font-display text-3xl font-bold text-foreground">
            Sobre el proyecto
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {project.overview}
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-primary-glow">
            Rol · {project.role}
          </p>
        </section>

        <section className="mt-16 grid gap-6 md:grid-cols-2" aria-label="Reto y solución">
          <div className="rounded-2xl border border-border bg-card/60 p-6 md:p-8">
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold text-foreground">
              <Target className="h-5 w-5 text-primary-glow" aria-hidden="true" /> El reto
            </h2>
            <ul className="mt-6 space-y-3">
              {project.challenge.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive/70"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card/60 p-6 md:p-8">
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold text-foreground">
              <Lightbulb className="h-5 w-5 text-primary-glow" aria-hidden="true" /> La solución
            </h2>
            <ul className="mt-6 space-y-3">
              {project.solution.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-16" aria-labelledby="features-title">
          <h2 id="features-title" className="font-display text-3xl font-bold text-foreground">
            Funcionalidades clave
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {project.features.map((feature, index) => (
              <div
                key={feature.title}
                className="glass rounded-2xl p-6 transition hover:border-primary/60"
              >
                <span className="font-mono text-xs text-primary-glow">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="outcomes-title">
          <h2 id="outcomes-title" className="font-display text-3xl font-bold text-foreground">
            Resultados
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {project.outcomes.map((outcome) => (
              <div
                key={outcome.label}
                className="rounded-2xl border border-border bg-card/40 p-6 text-center"
              >
                <div className="font-display text-3xl font-bold text-gradient">{outcome.value}</div>
                <div className="mt-2 text-xs text-muted-foreground">{outcome.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="stack-title">
          <h2 id="stack-title" className="font-display text-3xl font-bold text-foreground">
            Stack utilizado
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {project.stack.map((tech) => {
              const logoId = techIdFromName(tech);
              return (
                <div key={tech} className="glass flex items-center gap-3 rounded-xl p-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/15">
                    {logoId ? (
                      <TechLogo id={logoId} className="h-5 w-5" />
                    ) : (
                      <span className="font-mono text-xs text-primary-glow" aria-hidden="true">
                        {tech.slice(0, 2)}
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-xs text-foreground">{tech}</span>
                </div>
              );
            })}
          </div>
        </section>

        <nav
          className="mt-20 flex flex-col gap-4 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between"
          aria-label="Navegación de proyectos"
        >
          <Link
            to="/"
            hash="contacto"
            className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition hover:text-primary-glow"
          >
            ¿Tienes un proyecto similar? Hablemos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/proyectos/$slug"
            params={{ slug: next.id }}
            className="group inline-flex items-center gap-3 rounded-2xl border border-border bg-card/60 px-5 py-4 transition hover:border-primary hover:shadow-glow"
          >
            <span className="text-right">
              <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Siguiente proyecto
              </span>
              <span className="block font-display font-semibold text-foreground">{next.title}</span>
            </span>
            <ArrowRight
              className="h-5 w-5 text-primary-glow transition group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </article>
    </main>
  );
}
