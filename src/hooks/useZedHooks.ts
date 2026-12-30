import { useState, useEffect, useRef } from "react";

export type ThemeMode = "light" | "dark" | "system";

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem("theme") as ThemeMode | null;
    return saved || "system";
  });

  const [resolvedDark, setResolvedDark] = useState<boolean>(() =>
    document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const isDark =
        theme === "dark" || (theme === "system" && mq.matches);
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(isDark ? "dark" : "light");
      document.documentElement.style.colorScheme = isDark ? "dark" : "light";
      setResolvedDark(isDark);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);

  const updateTheme = (next: ThemeMode) => {
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  const toggleTheme = () => {
    updateTheme(resolvedDark ? "light" : "dark");
  };

  return { theme, resolvedDark, setTheme: updateTheme, toggleTheme };
}

export function useHeroEntrance() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = requestAnimationFrame(() => setPhase(1));
    const t2 = setTimeout(() => setPhase(2), 1400);
    const t3 = setTimeout(() => setPhase(3), 2500);
    return () => {
      cancelAnimationFrame(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return {
    headlineVisible: phase >= 1,
    mockupsVisible: phase >= 2,
    cardsVisible: phase >= 3,
  };
}

export function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export function useCycle(length: number, intervalMs = 4200, active = true) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!active || length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [length, intervalMs, active]);

  return index;
}
