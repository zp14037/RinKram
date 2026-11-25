import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

export function useLocal(key, initial) {
  const [v, setV] = useState(() => { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : initial; } catch { return initial; } });
  const set = useCallback((n) => setV((p) => { const nv = typeof n === "function" ? n(p) : n; try { localStorage.setItem(key, JSON.stringify(nv)); } catch {} return nv; }), [key]);
  return [v, set];
}

export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem("rinkram_theme") || "dark");
  useEffect(() => { document.documentElement.classList.toggle("light", theme === "light"); localStorage.setItem("rinkram_theme", theme); }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

export function useDemoRole() {
  return useLocal("rinkram_demoRole", null);
}

const sub = new Set();
let count = 0;
export const overlay = {
  push() { count++; sub.forEach((f) => f()); },
  pop() { count = Math.max(0, count - 1); sub.forEach((f) => f()); },
};
export const useOverlayOpen = () => useSyncExternalStore((f) => { sub.add(f); return () => sub.delete(f); }, () => count > 0);
export function useOverlayFlag(open) {
  useEffect(() => { if (!open) return; overlay.push(); return () => overlay.pop(); }, [open]);
}

export function useReducedMotion() {
  const [r, setR] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => { const m = window.matchMedia("(prefers-reduced-motion: reduce)"); const f = () => setR(m.matches); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  return r;
}
