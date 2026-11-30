import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { detectCountryCode, getCountry } from "@/data/countries";

export function useLocal(key, initial) {
  const [v, setV] = useState(() => { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : initial; } catch { return initial; } });
  const set = useCallback((n) => setV((p) => { const nv = typeof n === "function" ? n(p) : n; try { localStorage.setItem(key, JSON.stringify(nv)); } catch {} return nv; }), [key]);
  return [v, set];
}

export function useDemoRole() {
  return useLocal("rinkram_demoRole", null);
}

const SCOPE_KEY = "rinkram_scope";
const scopeSubs = new Set();
let currentScope = (() => {
  try {
    return localStorage.getItem(SCOPE_KEY) || "All";
  } catch {
    return "All";
  }
})();

export function setGlobalScope(next) {
  currentScope = next;
  try {
    localStorage.setItem(SCOPE_KEY, next);
  } catch {}
  scopeSubs.forEach((fn) => fn());
}

export function useScope() {
  const scope = useSyncExternalStore(
    (fn) => {
      scopeSubs.add(fn);
      return () => scopeSubs.delete(fn);
    },
    () => currentScope
  );
  return [scope, setGlobalScope];
}

const COUNTRY_KEY = "rinkram_country";
const countrySubs = new Set();
let currentCountryCode = (() => {
  try {
    return localStorage.getItem(COUNTRY_KEY) || detectCountryCode();
  } catch {
    return "IN";
  }
})();

export function setGlobalCountry(code) {
  currentCountryCode = code;
  try {
    localStorage.setItem(COUNTRY_KEY, code);
  } catch {}
  countrySubs.forEach((fn) => fn());
}

export function useCountry() {
  const code = useSyncExternalStore(
    (fn) => {
      countrySubs.add(fn);
      return () => countrySubs.delete(fn);
    },
    () => currentCountryCode
  );
  return [getCountry(code), setGlobalCountry];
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
