"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type UrduTributeProps = {
  children: ReactNode;
  className?: string;
};

/**
 * The Nastaliq face is ~230 KB, so it is only attached once the footer
 * approaches the viewport. Before that the line renders in the system
 * Urdu fallback with the same reserved height.
 */
export function UrduTribute({ children, className }: UrduTributeProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node || fontReady) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setFontReady(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setFontReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [fontReady]);

  return (
    <p
      ref={ref}
      lang="ur"
      dir="rtl"
      className={cn("min-h-10", fontReady && "font-urdu", className)}
    >
      {children}
    </p>
  );
}
