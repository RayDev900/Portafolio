import { useEffect, useState, type ReactNode } from "react";
import { RayDevLogoLoader } from "./RayDevLogoLoader";
import styles from "./SiteIntro.module.css";

type Phase = "visible" | "leaving" | "done";

/** Muestra el loader una vez y desbloquea el sitio cuando termina. */
export function SiteIntro({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("visible");

  useEffect(() => {
    if (phase === "done") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "leaving") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setPhase("done"), reduced ? 150 : 600);
    return () => window.clearTimeout(id);
  }, [phase]);

  if (phase === "done") return <>{children}</>;

  return (
    <>
      {children}
      <div
        className={`${styles["overlay"]} ${phase === "leaving" ? styles["leaving"] : ""}`}
        role="status"
        aria-live="polite"
        aria-label="Cargando el sitio"
      >
        <RayDevLogoLoader onComplete={() => setPhase("leaving")} />
      </div>
    </>
  );
}
