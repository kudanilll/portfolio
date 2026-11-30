"use client";

import type { ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import "lenis/dist/lenis.css";

// Drives Lenis from GSAP's ticker so smooth scroll and ScrollTrigger update in the same frame.
function GsapSync() {
  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    if (!lenis) return;
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ autoRaf: false }}>
      <GsapSync />
      {children}
    </ReactLenis>
  );
}
