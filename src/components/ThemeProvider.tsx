import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type Theme = "dev" | "hacker";
export const THEME_KEY = "raydev-theme";
export const themeBootScript = `try{document.documentElement.dataset.theme=localStorage.getItem('${THEME_KEY}')==='hacker'?'hacker':'dev'}catch{document.documentElement.dataset.theme='dev'}`;

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
  isTransitioning: boolean;
} | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dev");
  const [isTransitioning, setTransitioning] = useState(false);
  const locked = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    setTheme(document.documentElement.dataset["theme"] === "hacker" ? "hacker" : "dev");
    return () => timers.current.forEach(clearTimeout);
  }, []);
  const toggleTheme = useCallback(() => {
    if (locked.current) return;
    locked.current = true;
    setTransitioning(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next: Theme = document.documentElement.dataset["theme"] === "hacker" ? "dev" : "hacker";
    timers.current = [
      setTimeout(
        () => {
          document.documentElement.dataset["theme"] = next;
          setTheme(next);
          try {
            localStorage.setItem(THEME_KEY, next);
          } catch {
            /* Storage may be disabled. */
          }
        },
        reduced ? 75 : 300,
      ),
      setTimeout(
        () => {
          locked.current = false;
          setTransitioning(false);
        },
        reduced ? 150 : 600,
      ),
    ];
  }, []);
  useEffect(() => {
    let sequence = "";
    const konami = "ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba";
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        (target instanceof HTMLElement &&
          (target.isContentEditable || target.closest("input, textarea, select")))
      )
        return;
      sequence = (sequence + event.key).slice(-100);
      if (
        (sequence.toLowerCase().endsWith("hack") || sequence.endsWith(konami)) &&
        document.documentElement.dataset["theme"] !== "hacker"
      ) {
        sequence = "";
        toggleTheme();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleTheme]);
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isTransitioning }}>
      {children}
      {isTransitioning && (
        <div className="theme-sweep" aria-hidden="true">
          <div className="theme-sweep-glyphs">
            ア イ ウ エ オ 01 REACT 010 SQL ツ テ ト NODE 101
          </div>
        </div>
      )}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme requires ThemeProvider");
  return context;
}
