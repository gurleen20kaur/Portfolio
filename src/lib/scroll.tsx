"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "./hooks";

const LenisContext = createContext<{ current: Lenis | null }>({ current: null });

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.current = lenis;
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
}

export function useLenis() {
  return useContext(LenisContext);
}

/** Scroll to a section id (or "top"), through Lenis when it's running. */
export function scrollToTarget(lenis: Lenis | null, id: string) {
  const target = id === "top" ? 0 : document.getElementById(id);
  if (target === null) return;
  if (lenis) {
    lenis.scrollTo(target, { offset: 0, duration: 1.4 });
  } else if (typeof target === "number") {
    window.scrollTo({ top: 0 });
  } else {
    target.scrollIntoView();
  }
  if (typeof target !== "number") {
    history.replaceState(null, "", `#${id}`);
  }
}

export function useScrollTo() {
  const lenis = useLenis();
  return (id: string) => scrollToTarget(lenis.current, id);
}

export function stopScroll(stop: boolean, lenis: Lenis | null) {
  if (lenis) {
    if (stop) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = stop ? "hidden" : "";
}
