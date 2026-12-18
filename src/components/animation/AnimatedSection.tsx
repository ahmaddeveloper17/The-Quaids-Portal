"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type AnimatedSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  y?: number;
  start?: string;
};

export function AnimatedSection({
  children,
  className,
  id,
  delay = 0,
  y = 28,
  start = "top 86%",
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !ref.current) {
        return;
      }

      gsap.fromTo(
        ref.current,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          delay,
          scrollTrigger: {
            trigger: ref.current,
            start,
            once: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [reducedMotion, delay, y, start], revertOnUpdate: true },
  );

  return (
    <div ref={ref} id={id} className={cn(className)}>
      {children}
    </div>
  );
}
