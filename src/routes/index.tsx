import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Download, Linkedin, Mail, Code2, Database, Server } from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { MatrixRain } from "@/components/MatrixRain";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTheme } from "@/components/ThemeProvider";
import { HeroAvatar } from "@/components/HeroAvatar";
import { FloatingCard } from "@/components/FloatingCard";
import { HeroTitle } from "@/components/HeroTitle";
import { GithubLogo } from "@/components/GithubLogo";
import { AboutSection } from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import StackSection from "@/components/StackSection";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RayDev — Full-Stack Developer | Portafolio" },
      {
        name: "description",
        content:
          "Soy Ray, desarrollador Full-Stack. Construyo productos web rápidos, limpios y escalables.",
      },
      { property: "og:title", content: "RayDev — Full-Stack Developer" },
      { property: "og:description", content: "Productos web rápidos, limpios y escalables." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Stack", href: "#stack" },
  { label: "Proceso", href: "#proceso" },
  { label: "Contacto", href: "#contacto" },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/RayDev900",
    icon: <GithubLogo className="h-4 w-4" />,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/raydev",
    icon: <Linkedin className="h-4 w-4" />,
  },
  { label: "Correo", href: "mailto:hola@raydev.com", icon: <Mail className="h-4 w-4" /> },
];

function Logo() {
  return (
    <a
      href="#inicio"
      className="flex items-center gap-2 font-display text-base font-bold tracking-tight sm:text-lg"
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-navy to-primary text-primary-foreground shadow-glow sm:h-9 sm:w-9">
        R
      </span>
      Ray<span className="text-primary-glow">Dev</span>
    </a>
  );
}

const badges = [
  { I: Code2, t: "Frontend", s: "React · TailwindCSS", c: "left-[2%] top-[22%]", d: "0s" },
  { I: Server, t: "Backend", s: "Node · Express", c: "right-[6%] top-[42%]", d: "1.4s" },
  { I: Database, t: "Datos", s: "SQL · PostgreSQL", c: "left-[-6%] bottom-[26%]", d: "2.8s" },
];

function Index() {
  const { theme } = useTheme();
  return (
    <main className="hero-shell relative min-h-screen overflow-clip bg-background">
      <div className="bg-grid absolute inset-0" />
      <div className="dev-light absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
      <div className="dev-light absolute -bottom-32 right-[10%] h-[560px] w-[560px] rounded-full bg-primary/25 blur-[130px]" />
      {theme === "hacker" ? <MatrixRain /> : <ParticleField />}
      <div className="hacker-radial pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="hacker-scanlines pointer-events-none absolute inset-0 z-[6]"
        aria-hidden="true"
      />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6">
        <Logo />
        <nav
          aria-label="Navegación principal"
          className="glass hidden items-center gap-0.5 rounded-full px-1.5 py-1.5 md:flex lg:gap-1 lg:px-2"
        >
          {nav.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              className={`rounded-full px-2.5 py-1.5 text-xs transition-colors lg:px-4 lg:text-sm ${
                i === 0
                  ? "bg-primary/20 text-primary-glow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a
            href="/cv.pdf"
            className="glass inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm transition hover:border-primary sm:px-4"
          >
            <Download className="h-4 w-4" /> CV
          </a>
        </div>
      </header>

      <section
        id="inicio"
        className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] max-w-7xl scroll-mt-24 items-center px-4 pb-[46vh] sm:px-6 lg:pb-16"
      >
        {/* --- figure: suelta abajo a la derecha, cortada por el borde inferior --- */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] flex justify-end">
          <div className="relative h-[42vh] w-[80%] translate-y-[2.5vh] sm:h-[58vh] sm:w-[60%] sm:translate-y-[1.5vh] lg:h-[88vh] lg:w-[48%] lg:translate-y-0">
            <div
              className="radar-sweep absolute left-[46%] top-[54%] hidden h-[66vh] w-[66vh] -translate-x-1/2 -translate-y-1/2 rounded-full lg:block"
              aria-hidden="true"
            />
            {/* órbitas */}
            <div className="absolute left-[46%] top-[54%] hidden h-[30vh] w-[30vh] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15 lg:block" />
            <div className="absolute left-[46%] top-[54%] hidden h-[48vh] w-[48vh] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/12 lg:block" />
            <div className="absolute left-[46%] top-[54%] hidden h-[66vh] w-[66vh] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/10 lg:block" />
            <div className="absolute left-[46%] top-[54%] hidden h-[48vh] w-[48vh] -translate-x-1/2 -translate-y-1/2 animate-spin [animation-duration:38s] lg:block">
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-glow shadow-glow" />
            </div>
            <div className="absolute left-[46%] top-[54%] hidden h-[66vh] w-[66vh] -translate-x-1/2 -translate-y-1/2 animate-spin [animation-duration:60s] [animation-direction:reverse] lg:block">
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
            </div>

            <HeroAvatar />

            {badges.map(({ I, t, s, c, d }) => (
              <FloatingCard key={t} icon={I} title={t} subtitle={s} position={c} delay={d} />
            ))}
          </div>
        </div>

        <div className="max-w-xl animate-fade-up">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary-glow" /> Disponible para
            nuevos proyectos
          </span>
          <p className="hero-greeting mt-6 font-display text-xl text-muted-foreground md:text-2xl">
            {theme === "hacker" && <span aria-hidden="true">&gt; </span>}Hola, soy{" "}
            <span className="font-semibold text-primary-glow">Ray</span>
            {theme === "hacker" ? <span className="terminal-cursor">_</span> : " 👋"}
          </p>
          <HeroTitle />
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Convierto ideas en productos web rápidos, limpios y escalables — del diseño de la
            interfaz hasta el servidor.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-glow transition hover:bg-primary-glow"
            >
              Trabajemos juntos{" "}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#proyectos"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium transition hover:border-primary"
            >
              Ver proyectos
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-border pt-6">
            {[
              ["Mejora continua", "Aprender y evolucionar constantemente."],
              ["100%", "Compromiso"],
            ].map(([v, l]) => (
              <div key={l}>
                <div className="font-display text-2xl font-bold">{v}</div>
                <div className="text-xs text-muted-foreground">{l}</div>
              </div>
            ))}
            <div className="ml-auto flex gap-2">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="glass grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition hover:text-primary-glow"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AboutSection />
      <ProjectsSection />
      <StackSection />
      <ProcessSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
