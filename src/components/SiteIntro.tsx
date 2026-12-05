import { useEffect, useState, type ReactNode } from "react";
import { RayDevLogoLoader } from "./RayDevLogoLoader";
import styles from "./SiteIntro.module.css";

type Phase = "visible" | "leaving" | "done";

const INTRO_KEY = "raydev-intro-seen";

/** Muestra el loader una vez por sesión y desbloquea el sitio cuando termina. */
export function SiteIntro({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("visible");

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(INTRO_KEY) === "1") {
        setPhase("done");
        return;
      }
    } catch {
      /* Storage may be disabled. */
    }
  }, []);

  useEffect(() => {
    if (phase === "done") {
      try {
        window.sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* Storage may be disabled. */
      }
    }
  }, [phase]);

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
