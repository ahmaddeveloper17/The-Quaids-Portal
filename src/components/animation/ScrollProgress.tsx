"use client";

import { useEffect, useRef } from "react";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    let scrollableHeight = Math.max(root.scrollHeight - root.clientHeight, 0);

    const update = () => {
      frame = 0;
      const progress =
        scrollableHeight > 0 ? Math.min(Math.max(window.scrollY / scrollableHeight, 0), 1) : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const schedule = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(update);
    };

    const remeasure = () => {
      scrollableHeight = Math.max(root.scrollHeight - root.clientHeight, 0);
      schedule();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", remeasure);

    const resizeObserver =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(remeasure);

    resizeObserver?.observe(document.body);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", remeasure);
      resizeObserver?.disconnect();

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[var(--z-progress)] h-[2px] origin-left bg-gold"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
