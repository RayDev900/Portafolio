import { useState } from "react";

/*
 * Sección "Contacto" — formulario + información de contacto.
 * - Diseño coherente con la identidad de marca (oscuro, tecnológico, azul).
 * - Se adapta al tema activo (dev / hacker) usando tokens semánticos de Tailwind.
 * - Sin dependencias nuevas; solo React + Tailwind + SVG inline.
 * - Accesible: labels, aria-required, tipo de inputs correctos.
 */

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Social = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

/* ---------- Iconos SVG inline ---------- */
function IconMail({ className = "" }: { className?: string }) {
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
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function IconGithub({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.07 3.17 18.25 3.17 18.25c.053 0 .208 0 .237.099a.726.726 0 0 0 .272.071c.334.113.547.442.547.442c.418.609 1.04.773 1.376.617s.98-.196 1.32-.567c-.345-.325-.764-1.16-.28-1.439c1.112-.224 1.893-.33 2.438-.346.797-.239 1.29-.723 1.29-1.438 0-.264-.097-1.005-.15-1.457-.03-.071-.03-.141-.03-.141C7.8 8.597 7.16 7.31 7.16 7.31c-1.145-.415-2.167-1.39-2.167-1.39-1.218-.305-.664-.745.175-.807.435-.153.835-.145.835-.145c1.073.076 1.64.739 1.64 1.327 0 .338.135.647.321.873a1.37 1.37 0 0 0 .985.535c1.177.178 1.798.398 2.424.492s1.09-.241 1.33-.499c-.22-.6-.533-1.14-.88-1.584-0.97-0.436-1.826-0.693-2.09-0.988c0.175-0.246 0.39-0.538 0.67-0.841 0.054-0.116 0.092-0.236 0.092-0.362 0-0.85-0.572-1.548-1.432-1.951-0.462-0.139-0.91-0.216-1.424-0.194-0.511 0.022-0.994 0.145-1.268 0.441-0.274 0.297-0.421 0.659-0.421 1.029 0 0.422 0.145 0.826 0.397 1.115 0.298 0.349 0.69 0.577 1.133 0.688 0.019 0.257 0.098 0.491 0.216 0.669a1.12 1.12 0 0 0 0.697 0.404c0.398 0.088 0.803 0.059 1.195 0.028 0.791-0.062 1.593-0.191 2.348-0.416 0.113-0.05 0.227-0.108 0.341-0.163 0.398-0.216 0.781-0.475 1.117-0.776 0.727-0.636 1.307-1.349 1.741-2.106 0.421-0.744 0.615-1.573 0.615-2.448 0-0.873-0.287-1.691-0.812-2.326-0.526-0.636-1.267-0.997-2.07-1.196 0.657 0.113 1.295 0.323 1.946 0.627 0.225-0.271 0.364-0.585 0.364-0.932 0-0.644-0.352-1.171-0.943-1.391-0.591-0.221-1.289-0.344-2.003-0.344-0.951 0-1.809 0.256-2.504 0.677 0.743 0.166 1.323 0.493 1.666 0.887 0.343 0.393 0.572 0.853 0.691 1.335-0.024 0.062-0.052 0.122-0.081 0.182-0.297 0.547-0.927 0.89-1.632 0.89-0.044 0-0.087-0.006-0.131-0.015a0.73 0.73 0 0 0 -0.236 0.012c-0.157 0-0.312-0.018-0.464-0.051z" />
    </svg>
  );
}

function IconLinkedin({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268v-3.845c0-1.332-.023-3.062-.074-3.662-.075-.998-.73-1.842-1.773-1.842-.923 0-1.425.729-1.425 1.584v3.782h-3.429v-11h3.414v1.768c.316-.54 1.062-.847 2.129-.847 2.045 0 3.392 1.48 3.392 3.432v3.416z" />
    </svg>
  );
}

/* ---------- Campo de formulario ---------- */
function Field({
  label,
  id,
  type,
  name,
  value,
  onChange,
  required,
  placeholder,
}: {
  label: string;
  id: string;
  name: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="mb-4">
      <label
        htmlFor={id}
        className="block mb-1.5 text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider"
      >
        {label}
        {required && " *"}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-[12px] border border-border bg-card/60 px-4 py-3 text-sm text-foreground placeholder-muted-foreground/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all motion-reduce:transition-none"
      />
    </div>
  );
}

/* ---------- Botón enviar ---------- */
function SendButton({ sending }: { sending: boolean }) {
  return (
    <button
      type="submit"
      disabled={sending}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-display font-bold text-primary-foreground shadow-glow transition hover:bg-primary-glow active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed motion-reduce:transition-none"
    >
      {sending ? "Enviando…" : "Enviar mensaje"}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="ml-1"
      >
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    </button>
  );
}

/* ---------- Tarjeta de contacto ---------- */
function ContactCard({
  icon,
  title,
  value,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="rounded-[18px] border border-border bg-card/85 backdrop-blur-md p-5 transition-all duration-300 ease-out hover:border-primary hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]">
      <div className="w-10 h-10 rounded-[10px] border border-border/50 bg-card/60 flex items-center justify-center mb-3">
        {icon}
      </div>
      <h3 className="mb-1 font-display font-semibold text-lg text-foreground">{title}</h3>
      <a
        href={href || "#"}
        target={href ? "_blank" : undefined}
        rel={href ? "noopener noreferrer" : undefined}
        className={`text-sm text-muted-foreground transition-colors hover:text-primary ${href ? "underline decoration-primary/30 decoration-2" : ""}`}
      >
        {value}
      </a>
    </div>
  );
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1500);
  };

  const socials: Social[] = [
    {
      label: "GitHub",
      href: "https://github.com/raydev",
      icon: <IconGithub className="h-5 w-5" />,
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/raydev",
      icon: <IconLinkedin className="h-5 w-5" />,
    },
    {
      label: "Correo",
      href: "mailto:hola@raydev.com",
      icon: <IconMail className="h-5 w-5" />,
    },
  ];

  return (
    <section
      id="contacto"
      className="relative mx-auto max-w-[1120px] px-5 py-16 md:px-6 md:py-24 overflow-x-hidden"
    >
      {/* Etiqueta superior tipo píldora, igual que las otras secciones */}
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 font-mono text-xs text-muted-foreground mb-10">
        <span className="size-2 rounded-full bg-primary-glow shadow-glow" aria-hidden="true" />
        06 · contacto
      </span>

      <h2 className="mb-6 font-display font-bold text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05] tracking-tight text-foreground">
        Hablemos
      </h2>

      <p className="mb-16 max-w-2xl mx-auto text-lg text-muted-foreground">
        Tienes un proyecto en mente o quieres trabajar juntos. Escríbeme y conversamos.
      </p>

      <div className="grid gap-8 md:grid-cols-12 lg:gap-10">
        {/* Formulario: móvil completo · escritorio ~55 % */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Field
              label="Nombre"
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Tu nombre"
            />
            <Field
              label="Correo electrónico"
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="tucorreo@ejemplo.com"
            />
            <Field
              label="Asunto"
              id="subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Sobre qué quieres hablar"
            />
            <div className="mb-4">
              <label
                htmlFor="message"
                className="block mb-1.5 text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider"
              >
                Mensaje *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Cuéntame sobre tu proyecto…"
                className="w-full rounded-[12px] border border-border bg-card/60 px-4 py-3 text-sm text-foreground placeholder-muted-foreground/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all motion-reduce:transition-none"
              />
            </div>

            {sent ? (
              <div className="rounded-[12px] border border-primary/30 bg-primary/10 px-5 py-4 text-sm text-primary">
                ¡Mensaje enviado! Me pondré en contacto contigo pronto.
              </div>
            ) : (
              <SendButton sending={sending} />
            )}
          </form>
        </div>

        {/* Información de contacto: móvil arriba · escritorio derecha ~45 % */}
        <div className="order-1 lg:order-2 lg:col-span-5">
          <div className="space-y-5">
            <ContactCard
              icon={<IconMail className="h-5 w-5 text-primary-glow" />}
              title="Correo electrónico"
              value="hola@raydev.com"
              href="mailto:hola@raydev.com"
            />
            <ContactCard
              icon={<IconGithub className="h-5 w-5 text-primary-glow" />}
              title="GitHub"
              value="github.com/raydev"
              href="https://github.com/raydev"
            />
            <ContactCard
              icon={<IconLinkedin className="h-5 w-5 text-primary-glow" />}
              title="LinkedIn"
              value="linkedin.com/in/raydev"
              href="https://linkedin.com/in/raydev"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border bg-card/60 text-foreground px-4 py-2 flex items-center justify-center gap-2 transition-all hover:border-primary hover:text-primary hover:shadow-glow motion-reduce:transition-none"
              >
                {s.icon}
                <span className="text-xs font-mono">{s.label}</span>
              </a>
            ))}
          </div>

          <p className="mt-8 text-xs text-muted-foreground leading-relaxed">
            Respondo generalmente en menos de 48 horas. Si no recibes noticias, puedes escribirme
            directamente al correo.
          </p>
        </div>
      </div>
    </section>
  );
}
