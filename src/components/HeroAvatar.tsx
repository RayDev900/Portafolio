import { useTheme } from "./ThemeProvider";

/* Los avatares se sirven desde /public para que funcionen también fuera del host de assets. */
const AVATARS = {
  dev: "/avatar.png",
  hacker: "/hacker-avatar.png",
} as const;

export function HeroAvatar() {
  const { theme } = useTheme();
  return (
    <div
      className={`hero-avatar relative z-10 h-full w-full translate-x-[7%] ${theme === "hacker" ? "avatar-hacker" : ""}`}
    >
      <img
        src={AVATARS.dev}
        alt={theme === "dev" ? "Ray, desarrollador Full-Stack" : ""}
        aria-hidden={theme !== "dev"}
        loading="eager"
        decoding="async"
        className="avatar-layer avatar-dev absolute inset-0 h-full w-full object-contain object-bottom"
      />
      <img
        src={AVATARS.hacker}
        alt={theme === "hacker" ? "Ray con sudadera y laptop en modo hacker" : ""}
        aria-hidden={theme !== "hacker"}
        loading="eager"
        decoding="async"
        className="avatar-layer avatar-dark absolute inset-0 h-full w-full object-contain object-bottom"
      />
    </div>
  );
}
