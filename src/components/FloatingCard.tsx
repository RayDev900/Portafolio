import type { LucideIcon } from "lucide-react";

export function FloatingCard({
  icon: Icon,
  title,
  subtitle,
  position,
  delay,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  position: string;
  delay: string;
}) {
  return (
    <div
      className={`floating-card glass animate-float absolute z-20 hidden items-center gap-3 rounded-2xl px-4 py-3 lg:flex ${position}`}
      style={{ animationDelay: delay }}
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/20 text-primary-glow">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="floating-subtitle font-mono text-xs text-muted-foreground">{subtitle}</div>
      </div>
    </div>
  );
}
