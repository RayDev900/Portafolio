import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

const title = "Full-Stack";
const second = "Developer";
const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
export function HeroTitle() {
  const { theme } = useTheme();
  const [text, setText] = useState(title + second);
  useEffect(() => {
    if (theme !== "hacker" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(title + second);
      return;
    }
    const target = title + second;
    const start = performance.now();
    const timer = setInterval(() => {
      const count = Math.floor(((performance.now() - start) / 1000) * target.length);
      setText(
        [...target]
          .map((char, index) =>
            index < count || char === "-"
              ? char
              : glyphs.charAt(Math.floor(Math.random() * glyphs.length)),
          )
          .join(""),
      );
      if (count >= target.length) {
        setText(target);
        clearInterval(timer);
      }
    }, 45);
    return () => clearInterval(timer);
  }, [theme]);
  return (
    <h1
      aria-label="Full-Stack Developer"
      className="hero-title mt-2 font-display text-[clamp(2.1rem,10.5vw,4.5rem)] font-bold leading-[1.02] tracking-tight md:text-7xl"
    >
      <span aria-hidden="true" className="text-gradient">
        <span>{text.slice(0, 5)}</span>
        <span className="title-stack">{text.slice(5, 10)}</span>
      </span>
      <br />
      <span aria-hidden="true">{text.slice(10)}</span>
    </h1>
  );
}
