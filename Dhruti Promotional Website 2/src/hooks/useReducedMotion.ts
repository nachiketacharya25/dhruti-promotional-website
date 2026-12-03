import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "dhruti:reduced-motion";

function osPrefers() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function apply(value: boolean) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset["reducedMotion"] = value ? "true" : "false";
}

/**
 * Reduced-motion preference. Defaults to the OS setting, overridable by the
 * navbar Appearance control and persisted to localStorage.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    const initial = stored === null ? osPrefers() : stored === "true";
    setReduced(initial);
    apply(initial);
    setHydrated(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue !== null) {
        const next = e.newValue === "true";
        setReduced(next);
        apply(next);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const set = useCallback((value: boolean) => {
    setReduced(value);
    apply(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent("dhruti:reduced-motion", { detail: value }));
  }, []);

  // keep multiple hook instances in sync within the page
  useEffect(() => {
    const onChange = (e: Event) => setReduced((e as CustomEvent<boolean>).detail);
    window.addEventListener("dhruti:reduced-motion", onChange);
    return () => window.removeEventListener("dhruti:reduced-motion", onChange);
  }, []);

  return { reduced, setReduced: set, hydrated };
}
