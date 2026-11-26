import portrait from "@/assets/ray-portrait.png.asset.json";
import hacker from "@/assets/hacker-avatar.png.asset.json";
import { useTheme } from "./ThemeProvider";

export function HeroAvatar() {
  const { theme } = useTheme();
  return <div className={`hero-avatar relative z-10 h-full w-full translate-x-[7%] ${theme === "hacker" ? "avatar-hacker" : ""}`}>
    <img src={portrait.url} alt={theme === "dev" ? "Ray, desarrollador Full-Stack" : ""} aria-hidden={theme !== "dev"} className="avatar-layer avatar-dev absolute inset-0 h-full w-full object-contain object-bottom" />
    <img src={hacker.url} alt={theme === "hacker" ? "Ray con sudadera y laptop en modo hacker" : ""} aria-hidden={theme !== "hacker"} className="avatar-layer avatar-dark absolute inset-0 h-full w-full object-contain object-bottom" />
  </div>;
}