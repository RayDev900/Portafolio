import { Code2, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme, isTransitioning } = useTheme();
  const label = theme === "dev" ? "Cambiar a modo hacker" : "Cambiar a modo dev";
  return (
    <Button
      variant="ghost"
      role="switch"
      aria-checked={theme === "hacker"}
      aria-label={label}
      title={label}
      disabled={isTransitioning}
      onClick={toggleTheme}
      className="theme-toggle glass relative h-10 w-[76px] shrink-0 gap-4 rounded-full px-3"
    >
      <span className="theme-toggle-thumb" aria-hidden="true" />
      <Code2 className="relative z-10" />
      <Terminal className="relative z-10" />
    </Button>
  );
}
