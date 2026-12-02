import { useEffect, useRef } from "react";

const characters = "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789<>/{}[]";
const words = ["React", "Node", "SQL", "TypeScript"];

export function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    type Column = { x: number; y: number; speed: number; opacity: number; glyphs: string[] };
    let columns: Column[] = [];
    let width = 0,
      height = 0,
      frame = 0,
      previous = 0;
    let bright = "",
      green = "";
    const randomGlyph = () => characters.charAt(Math.floor(Math.random() * characters.length));
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const style = getComputedStyle(document.documentElement);
      green = style.getPropertyValue("--primary").trim();
      bright = style.getPropertyValue("--foreground").trim();
      const spacing = width < 768 ? 38 : 26;
      columns = Array.from({ length: Math.ceil(width / spacing) }, (_, index) => {
        const glyphs = Array.from({ length: 16 + Math.floor(Math.random() * 12) }, randomGlyph);
        if (Math.random() < 0.24) {
          const word = words[Math.floor(Math.random() * words.length)] ?? "SQL";
          glyphs.splice(3, word.length, ...word);
        }
        return {
          x: index * spacing,
          y: Math.random() * (height + 500),
          speed: 0.6 + Math.random() * 1.4,
          opacity: 0.22 + Math.random() * 0.3,
          glyphs,
        };
      });
      draw(0);
    };
    const draw = (step: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = "13px 'JetBrains Mono', monospace";
      for (const column of columns) {
        column.y += column.speed * step;
        if (column.y > height + column.glyphs.length * 18) column.y = -20;
        const legibility = width < 768 ? 0.23 : column.x < width * 0.5 ? 0.18 : 0.8;
        column.glyphs.forEach((glyph, index) => {
          ctx.globalAlpha = column.opacity * legibility * (1 - index / column.glyphs.length);
          ctx.fillStyle = index === 0 ? bright : green;
          ctx.fillText(glyph, column.x, column.y - index * 18);
        });
      }
    };
    const tick = (time: number) => {
      if (time - previous >= 1000 / 30) {
        draw(Math.min((time - previous) / 16.67, 3));
        previous = time;
      }
      frame = requestAnimationFrame(tick);
    };
    const resume = () => {
      cancelAnimationFrame(frame);
      previous = performance.now();
      if (!document.hidden && !reduced.matches) frame = requestAnimationFrame(tick);
      else if (!document.hidden) draw(0);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    resume();
    document.addEventListener("visibilitychange", resume);
    reduced.addEventListener("change", resume);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", resume);
      reduced.removeEventListener("change", resume);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      data-background="matrix"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
