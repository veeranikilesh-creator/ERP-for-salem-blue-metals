"use client";

import { useEffect } from "react";

export function CursorGlowTracker() {
  useEffect(() => {
    let frame = 0;
    let lastX = 0;
    let lastY = 0;
    let lastTarget: Element | null = null;

    const onMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      lastTarget = e.target as Element | null;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!lastTarget) return;
        const el = lastTarget.closest(".cursor-glow") as HTMLElement | null;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const mx = ((lastX - rect.left) / rect.width) * 100;
        const my = ((lastY - rect.top) / rect.height) * 100;
        el.style.setProperty("--mx", `${mx}%`);
        el.style.setProperty("--my", `${my}%`);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
