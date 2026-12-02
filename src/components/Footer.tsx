import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

/*
 * Footer RayDev
 * - Usa tokens semánticos de Tailwind (adaptable a dev / hacker).
 * - Animación de brillo azul que se desplaza detrás del logo.
 * - Solo React + Tailwind + SVG inline.
 */

const EMAIL = "hola@raydev.com";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/raydev", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/raydev", icon: "linkedin" },
  { label: "Correo", href: `mailto:${EMAIL}`, icon: "mail" },
] as const;

const NAV = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Stack", href: "#stack" },
] as const;

/* ---------- Iconos SVG inline ---------- */
function IconMail({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function IconGithub({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function IconLinkedin({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268v-3.845c0-1.332-.023-3.062-.074-3.662-.075-.998-.73-1.842-1.773-1.842-.923 0-1.425.729-1.425 1.584v3.782h-3.429v-11h3.414v1.768c.316-.54 1.062-.847 2.129-.847 2.045 0 3.392 1.48 3.392 3.432v3.416z" />
    </svg>
  );
}

function getIcon(name: (typeof SOCIALS)[number]["icon"]) {
  const c = "h-[18px] w-[18px]";
  if (name === "github") return <IconGithub className={c} />;
  if (name === "linkedin") return <IconLinkedin className={c} />;
  return <IconMail className={c} />;
}

/* ---------- Footer ---------- */
export default function Footer() {
  const { theme } = useTheme();
  const hacker = theme === "hacker";
  const [copied, setCopied] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const toTop = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  };

  const glowColor = hacker ? "var(--primary-glow)" : "#3b82f6";
  const glowOpacity = hacker ? "0.25" : "0.20";

  return (
    <footer id="footer" className="relative overflow-hidden border-t border-border">
      <style>{`
        @keyframes footer-glow {
          0% { transform: translateX(-120%) scale(1); opacity: 0; }
          40% { opacity: 0.6; }
          100% { transform: translateX(120%) scale(1.2); opacity: 0; }
        }
        @keyframes footer-beam {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        @keyframes footer-ping {
          0% { transform: scale(1); opacity: .7; }
          100% { transform: scale(2.6); opacity: 0; }
        }
        @keyframes footer-rise {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: none; }
        }
        .footer-rise { animation: footer-rise .7s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .footer-glow, .footer-beam, .footer-ping, .footer-rise { animation: none !important; }
          .footer-glow { display: none; }
        }
      `}</style>

      {/* Grilla técnica tenue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(59,130,246,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />

      {/* Resplandor que se desplaza */}
      <div
        aria-hidden="true"
        className="footer-glow pointer-events-none absolute -top-40 left-0 z-0 h-[220px] w-[220px] rounded-full blur-[100px]"
        style={{
          backgroundColor: glowColor,
          opacity: glowOpacity,
          animation: reduced ? "none" : "footer-glow 6s ease-in-out infinite",
        }}
      />

      {/* Haz de luz sobre el borde superior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
      >
        <div
          className="footer-beam h-px w-1/4"
          style={{
            background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
            animation: "footer-beam 5s ease-in-out infinite",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1120px] px-5 py-16 md:px-6 md:py-24">
        {/* Llamada a la acción */}
        <div className="footer-rise flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 font-mono text-xs text-muted-foreground">
            <span className="relative grid h-2 w-2 place-items-center">
              <span
                className="footer-ping absolute h-2 w-2 rounded-full bg-primary"
                style={{ animation: "footer-ping 2s ease-out infinite" }}
              />
              <span className="relative h-2 w-2 rounded-full bg-primary" />
            </span>
            Disponible para nuevos proyectos
          </span>

          <h2 className="mt-6 max-w-2xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-foreground md:text-6xl">
            Tu idea ya pasó demasiado tiempo en{" "}
            <span className="bg-gradient-to-r from-primary/40 via-primary to-primary/80 bg-clip-text text-transparent">
              borrador.
            </span>
          </h2>
          <p className="mt-5 max-w-lg text-muted-foreground">
            Cuéntame qué quieres construir. Respondo rápido y sin rodeos.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_44px_rgba(59,130,246,0.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Trabajemos juntos
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              >
                →
              </span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3.5 font-mono text-sm text-foreground transition-all duration-300 hover:border-primary hover:shadow-[0_0_28px_rgba(59,130,246,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
            >
              <span aria-live="polite">{copied ? "¡Copiado!" : EMAIL}</span>
            </button>
          </div>
        </div>

        {/* Fila principal */}
        <div className="mt-16 grid gap-10 border-t border-border pt-10 md:mt-20 md:grid-cols-3 md:items-center">
          {/* Marca */}
          <div className="flex flex-col items-center gap-3 md:items-start">
            <div className="flex items-center gap-2">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-navy to-primary text-primary-foreground shadow-glow">
                R
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-foreground">
                Ray<span className="text-primary-glow">Dev</span>
              </span>
            </div>
            <p className="max-w-[260px] text-center text-sm text-muted-foreground md:text-left">
              Full-Stack Developer · Productos web rápidos, limpios y escalables
            </p>
          </div>

          {/* Navegación */}
          <nav
            aria-label="Pie de página"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                className="relative text-sm text-muted-foreground transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:after:transition-none"
              >
                {n.label}
              </a>
            ))}
          </nav>

          {/* Redes */}
          <div className="flex items-center justify-center gap-3 md:justify-end">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.icon === "mail" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="group relative grid h-10 w-10 place-items-center rounded-full border border-border bg-card/60 text-foreground transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary hover:text-primary hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {getIcon(s.icon)}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-9 rounded-md border border-border bg-card/85 px-2 py-1 font-mono text-[11px] text-muted-foreground opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {s.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Ray Dev · Todos los derechos reservados</p>
          <button
            type="button"
            onClick={toTop}
            className="group inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 font-mono transition-colors duration-300 hover:border-primary hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
          >
            Volver arriba
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
