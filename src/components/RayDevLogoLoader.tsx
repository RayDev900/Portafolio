import { useCallback, useEffect, useId, useLayoutEffect, useRef } from "react";
import styles from "./RayDevLogoLoader.module.css";
import { SUBTITLE_PATHS, WORDMARK_PATHS } from "./raydevPaths";
import { useTheme } from "./ThemeProvider";
import { MatrixRain } from "./MatrixRain";
import { ParticleField } from "./ParticleField";

/* ---------- Timeline (ms) ---------- */
const DRAW_DURATION = 2650;
const FADE_START = 3100;
const FADE_DURATION = 700;
const SHADOW_START = 3800;
const SHADOW_DURATION = 800;
const INTRO_END = 4500;

const OUTER_R =
  "M0 0H77.9A49.02 49.02 0 0 1 98.03 93.72L89.14 84.13A36.86 36.86 0 0 0 77.9 12.16H12.54V114.76H76.38L80.94 108.3Q89.3 112.1 87.02 116.66Q83.98 122.74 67.64 126.92H0Z";
const INNER_R =
  "M23.56 23.56H77.9A25.46 25.46 0 0 1 80.12 74.38L128.77 126.92H112.86L63.46 74.86H35.72V104.5H23.56ZM35.72 35.34H77.9A13.3 13.3 0 0 1 77.9 62.32H35.72Z";
const DIVIDER = "M157 10V120";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (value: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(value, 0, 1));

type DrawItem = { el: SVGPathElement | null; delay: number };

/** Intro del portafolio: dibuja el logotipo y avisa cuando termina. */
export function RayDevLogoLoader({ onComplete }: { onComplete?: () => void }) {
  const { theme } = useTheme();
  const rawId = useId();
  const safeId = rawId.replace(/:/g, "");
  const gradId = `raydev-grad-${safeId}`;
  const shadowId = `raydev-shadow-${safeId}`;

  const glowWideRef = useRef<SVGFEFloodElement | null>(null);
  const glowTightRef = useRef<SVGFEFloodElement | null>(null);
  const wrapperRef = useRef<SVGGElement | null>(null);
  const outlineGroupRef = useRef<SVGGElement | null>(null);
  const fillGroupRef = useRef<SVGGElement | null>(null);
  const outerRef = useRef<SVGPathElement | null>(null);
  const innerRef = useRef<SVGPathElement | null>(null);
  const dividerRef = useRef<SVGPathElement | null>(null);
  const wordRefs = useRef<(SVGPathElement | null)[]>([]);
  const subRefs = useRef<(SVGPathElement | null)[]>([]);
  const itemsRef = useRef<(DrawItem & { len: number })[]>([]);

  const elapsedRef = useRef(0);
  const lastTsRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const reducedRef = useRef(false);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const setShadow = useCallback((amount: number) => {
    glowWideRef.current?.setAttribute("flood-opacity", String(0.85 * amount));
    glowTightRef.current?.setAttribute("flood-opacity", String(0.9 * amount));
  }, []);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current?.();
  }, []);

  const render = useCallback(
    (time: number) => {
      for (const item of itemsRef.current) {
        if (!item.el) continue;
        const progress = ease((time - item.delay) / DRAW_DURATION);
        item.el.style.strokeDashoffset = String(item.len * (1 - progress));
      }

      const crossfade = ease((time - FADE_START) / FADE_DURATION);
      if (outlineGroupRef.current) outlineGroupRef.current.style.opacity = String(1 - crossfade);
      if (fillGroupRef.current) fillGroupRef.current.style.opacity = String(crossfade);
      if (wrapperRef.current) wrapperRef.current.style.opacity = "1";

      setShadow(ease((time - SHADOW_START) / SHADOW_DURATION));
    },
    [setShadow],
  );

  const renderStatic = useCallback(() => {
    if (outlineGroupRef.current) outlineGroupRef.current.style.opacity = "0";
    if (fillGroupRef.current) fillGroupRef.current.style.opacity = "1";
    if (wrapperRef.current) wrapperRef.current.style.opacity = "1";
    setShadow(1);
  }, [setShadow]);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    lastTsRef.current = null;
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    const tick = (now: number) => {
      if (lastTsRef.current !== null) {
        elapsedRef.current += now - lastTsRef.current;
        if (elapsedRef.current >= INTRO_END) {
          elapsedRef.current = INTRO_END;
          render(INTRO_END);
          stopLoop();
          finish();
          return;
        }
      }
      lastTsRef.current = now;
      render(elapsedRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [finish, render, stopLoop]);

  /* Measure path lengths before first paint. */
  useLayoutEffect(() => {
    const items: DrawItem[] = [
      { el: outerRef.current, delay: 0 },
      { el: innerRef.current, delay: 120 },
      { el: dividerRef.current, delay: 220 },
    ];
    const wordCount = wordRefs.current.length;
    wordRefs.current.forEach((el, index) =>
      items.push({
        el,
        delay: 160 + (wordCount > 1 ? (180 * index) / (wordCount - 1) : 0),
      }),
    );
    const subCount = subRefs.current.length;
    subRefs.current.forEach((el, index) =>
      items.push({
        el,
        delay: 200 + (subCount > 1 ? (180 * index) / (subCount - 1) : 0),
      }),
    );

    itemsRef.current = items.map((item) => {
      const len = item.el ? item.el.getTotalLength() : 0;
      if (item.el) {
        item.el.style.strokeDasharray = `${len} ${len}`;
        item.el.style.strokeDashoffset = String(len);
      }
      return { ...item, len };
    });

    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedRef.current) renderStatic();
    else render(elapsedRef.current);
  }, [render, renderStatic]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = (event: MediaQueryListEvent) => {
      reducedRef.current = event.matches;
      if (event.matches) {
        stopLoop();
        renderStatic();
      } else {
        elapsedRef.current = 0;
        render(0);
        startLoop();
      }
    };
    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else if (!reducedRef.current && !completedRef.current) startLoop();
    };

    mq.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);
    if (!reducedRef.current) startLoop();

    // Respaldo con reloj real: en pestañas en segundo plano el RAF se limita.
    const finishTimer = window.setTimeout(finish, reducedRef.current ? 600 : INTRO_END);

    return () => {
      stopLoop();
      window.clearTimeout(finishTimer);
      mq.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [finish, render, renderStatic, startLoop, stopLoop]);

  return (
    <section className={styles["section"]} aria-label="Cargando el sitio">
      {theme === "hacker" ? <MatrixRain /> : <ParticleField />}
      <div className={styles["ring"]} aria-hidden="true" />
      <div className={styles["ringInner"]} aria-hidden="true" />

      <svg
        className={styles["logo"]}
        viewBox="-6 -6 482 144"
        role="img"
        aria-label="RayDev — Full-Stack Developer logo"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id={gradId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="127"
            x2="127"
            y2="0"
          >
            <stop offset="0" stopColor="var(--navy)" />
            <stop offset="0.75" stopColor="var(--primary)" />
            <stop offset="1" stopColor="var(--primary-glow)" />
          </linearGradient>
          <filter
            id={shadowId}
            x="-12%"
            y="-45%"
            width="124%"
            height="190%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="blurWide" />
            <feOffset in="blurWide" dy="3" result="offWide" />
            <feFlood
              ref={glowWideRef}
              floodColor="var(--primary)"
              floodOpacity="0.85"
              result="colorWide"
            />
            <feComposite in="colorWide" in2="offWide" operator="in" result="shadowWide" />
            <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blurTight" />
            <feOffset in="blurTight" dy="2" result="offTight" />
            <feFlood
              ref={glowTightRef}
              floodColor="var(--primary)"
              floodOpacity="0.9"
              result="colorTight"
            />
            <feComposite in="colorTight" in2="offTight" operator="in" result="shadowTight" />
            <feMerge>
              <feMergeNode in="shadowWide" />
              <feMergeNode in="shadowTight" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g ref={wrapperRef}>
          {/* Filled group (SSR renders it so no-JS shows the logo). */}
          <g ref={fillGroupRef} style={{ opacity: 1 }}>
            <path d={OUTER_R} fill={`url(#${gradId})`} fillRule="evenodd" />
            <path d={INNER_R} fill={`url(#${gradId})`} fillRule="evenodd" />
            <path
              d={DIVIDER}
              stroke="var(--muted-foreground)"
              strokeOpacity="0.4"
              strokeWidth="1.6"
              fill="none"
            />
            <g filter={`url(#${shadowId})`}>
              <g fill="var(--foreground)">
                {WORDMARK_PATHS.slice(0, 3).map((path, index) => (
                  <path key={index} d={path} />
                ))}
              </g>
              <g fill="var(--primary)">
                {WORDMARK_PATHS.slice(3).map((path, index) => (
                  <path key={`dev-${index}`} d={path} />
                ))}
              </g>
              <g fill="var(--muted-foreground)">
                {SUBTITLE_PATHS.map((path, index) => (
                  <path key={index} d={path} />
                ))}
              </g>
            </g>
          </g>

          {/* Outline group (drawn first, then crossfaded out). */}
          <g
            ref={outlineGroupRef}
            style={{ opacity: 0 }}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.4"
          >
            <path ref={outerRef} d={OUTER_R} stroke="var(--primary)" />
            <path ref={innerRef} d={INNER_R} stroke="var(--primary)" />
            <path
              ref={dividerRef}
              d={DIVIDER}
              stroke="var(--muted-foreground)"
              strokeOpacity="0.4"
            />
            <g stroke="var(--foreground)">
              {WORDMARK_PATHS.slice(0, 3).map((path, index) => (
                <path
                  key={index}
                  d={path}
                  ref={(el) => {
                    wordRefs.current[index] = el;
                  }}
                />
              ))}
            </g>
            <g stroke="var(--primary)">
              {WORDMARK_PATHS.slice(3).map((path, index) => (
                <path
                  key={`dev-${index}`}
                  d={path}
                  ref={(el) => {
                    wordRefs.current[index + 3] = el;
                  }}
                />
              ))}
            </g>
            <g stroke="var(--muted-foreground)" strokeWidth="0.6">
              {SUBTITLE_PATHS.map((path, index) => (
                <path
                  key={index}
                  d={path}
                  ref={(el) => {
                    subRefs.current[index] = el;
                  }}
                />
              ))}
            </g>
          </g>
        </g>
      </svg>
    </section>
  );
}
