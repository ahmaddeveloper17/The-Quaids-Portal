"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type RevealTextProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  start?: string;
  animate?: boolean;
};

export function RevealText({
  text,
  className,
  delay = 0,
  stagger = 0.035,
  start = "top 88%",
  animate = true,
}: RevealTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!animate || reducedMotion || !ref.current) {
        return;
      }

      const words = ref.current.querySelectorAll<HTMLElement>("[data-reveal-word]");

      if (!words.length) {
        return;
      }

      gsap.from(words, {
        yPercent: 115,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger,
        delay,
        scrollTrigger: {
          trigger: ref.current,
          start,
          once: true,
        },
      });
    },
    {
      scope: ref,
      dependencies: [animate, reducedMotion, text, delay, stagger, start],
      revertOnUpdate: true,
    },
  );

  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span ref={ref} className={cn("inline", className)}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
            <span data-reveal-word className="inline-block">
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
