"use client";

import { useEffect, useState, type CSSProperties } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { LANDING_REVEAL_EVENT } from "@/lib/events";
import { cn } from "@/lib/utils";

import { PakistanFlagDisc } from "./PakistanFlagDisc";

let hasShownLoader = false;

const LOAD_DURATION = 1500;
const FINISH_DURATION = 180;
const HARD_LIMIT = 2200;
const EXIT_DELAY = 70;
const CLOSE_DURATION = 620;
const REVEAL_DELAY = 100;
const REVEAL_DURATION = 340;

const DUST = [
  { top: "18%", left: "16%", size: 3, delay: "-2s", duration: "9s" },
  { top: "30%", left: "80%", size: 2, delay: "-5s", duration: "11s" },
  { top: "62%", left: "12%", size: 2, delay: "-7s", duration: "10s" },
  { top: "74%", left: "86%", size: 3, delay: "-3s", duration: "12s" },
  { top: "42%", left: "90%", size: 1.5, delay: "-8s", duration: "8s" },
  { top: "22%", left: "32%", size: 1.5, delay: "-4s", duration: "13s" },
  { top: "56%", left: "22%", size: 1.5, delay: "-9s", duration: "10s" },
] as const;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function LandingLoader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !hasShownLoader);
  const [progress, setProgress] = useState(1);
  const [closing, setClosing] = useState(false);
  const [revealing, setRevealing] = useState(false);

  useEffect(() => {
    if (!visible) {
      return;
    }

    hasShownLoader = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let loaded = document.readyState === "complete";
    const handleLoad = () => {
      loaded = true;
    };
    window.addEventListener("load", handleLoad, { once: true });

    // Block user scrolling only; programmatic navigation and scrollIntoView still work.
    const blockScroll = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    const scrollKeys = new Set([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"]);
    const blockScrollKeys = (event: KeyboardEvent) => {
      if (!event.metaKey && !event.ctrlKey && !event.altKey && scrollKeys.has(event.key)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("wheel", blockScroll, { passive: false, capture: true });
    window.addEventListener("touchmove", blockScroll, { passive: false, capture: true });
    window.addEventListener("keydown", blockScrollKeys, { capture: true });

    const startedAt = performance.now();
    let displayed = 1;
    let finishing = false;
    let finishStartedAt = 0;
    let finishFrom = 1;
    let raf = 0;
    let closeTimer: number | undefined;
    let revealTimer: number | undefined;
    let doneTimer: number | undefined;
    let stopped = false;

    const finish = () => {
      displayed = 100;
      setProgress(100);

      closeTimer = window.setTimeout(() => setClosing(true), EXIT_DELAY);
      revealTimer = window.setTimeout(
        () => {
          setRevealing(true);
          window.dispatchEvent(new Event(LANDING_REVEAL_EVENT));
        },
        EXIT_DELAY + CLOSE_DURATION + REVEAL_DELAY,
      );
      doneTimer = window.setTimeout(
        () => setVisible(false),
        EXIT_DELAY + CLOSE_DURATION + REVEAL_DELAY + REVEAL_DURATION,
      );
    };

    const tick = (now: number) => {
      if (stopped) {
        return;
      }

      if (finishing) {
        const t = Math.min(1, (now - finishStartedAt) / FINISH_DURATION);
        displayed = Math.max(
          displayed,
          Math.round(finishFrom + (100 - finishFrom) * easeOutCubic(t)),
        );
        setProgress(displayed);

        if (t >= 1) {
          finish();
          return;
        }
      } else {
        const elapsed = now - startedAt;
        const t = Math.min(1, elapsed / LOAD_DURATION);
        const ceiling = loaded ? 100 : 98;
        const target = Math.max(1, Math.round(1 + (ceiling - 1) * easeInOutCubic(t)));

        if (target !== displayed) {
          displayed = target;
          setProgress(displayed);
        }

        if (t >= 1) {
          if (loaded) {
            finish();
            return;
          }

          if (elapsed >= HARD_LIMIT) {
            finishing = true;
            finishStartedAt = now;
            finishFrom = displayed;
          }
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("load", handleLoad);
      window.removeEventListener("wheel", blockScroll, { capture: true });
      window.removeEventListener("touchmove", blockScroll, { capture: true });
      window.removeEventListener("keydown", blockScrollKeys, { capture: true });

      if (closeTimer !== undefined) {
        window.clearTimeout(closeTimer);
      }

      if (revealTimer !== undefined) {
        window.clearTimeout(revealTimer);
      }

      if (doneTimer !== undefined) {
        window.clearTimeout(doneTimer);
      }
    };
  }, [visible]);

  if (!visible || reducedMotion) {
    return null;
  }

  const label = String(progress).padStart(3, "0");
  const progressAngle = (progress / 100) * Math.PI * 2;
  const progressX = 50 + 48 * Math.cos(progressAngle);
  const progressY = 50 + 48 * Math.sin(progressAngle);

  return (
    <div
      data-landing-loader
      role="status"
      aria-live="polite"
      aria-label="Loading The Legacy"
      className="landing-loader-fallback fixed inset-0 z-[300] overflow-hidden bg-deep-green text-ivory motion-reduce:hidden"
      style={{
        opacity: revealing ? 0 : 1,
        pointerEvents: revealing ? "none" : undefined,
        transition: `opacity ${REVEAL_DURATION}ms var(--ease-editorial)`,
      }}
    >
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 overflow-hidden",
          closing ? "scale-[1.06] opacity-0" : "scale-100 opacity-100",
        )}
        style={
          {
            clipPath: closing ? "circle(0% at 50% 46%)" : "circle(145% at 50% 46%)",
            transition: `clip-path ${CLOSE_DURATION}ms cubic-bezier(0.76, 0, 0.24, 1), opacity 1000ms var(--ease-editorial), transform ${CLOSE_DURATION}ms cubic-bezier(0.76, 0, 0.24, 1)`,
            willChange: "clip-path, opacity, transform",
          } satisfies CSSProperties
        }
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(198,161,91,0.18)_0%,transparent_56%),radial-gradient(ellipse_at_8%_92%,rgba(1,65,28,0.6)_0%,transparent_52%),linear-gradient(180deg,#04130d_0%,#061a13_54%,#04130d_100%)]" />
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(243,239,229,0.55)_0.6px,transparent_0.6px)] [background-size:28px_28px] opacity-[0.14]" />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-6 sm:px-10 sm:py-8">
          <span className="font-display text-xl tracking-[0.04em] text-ivory sm:text-2xl">
            THE LEGACY
          </span>
          <span className="text-kicker font-medium tracking-[0.22em] text-gold/85 uppercase">
            1876–2026
          </span>
        </div>

        {DUST.map((dot, index) => (
          <span
            key={index}
            className="absolute animate-[loader-float_var(--dur)_ease-in-out_infinite] rounded-full bg-gold/70"
            style={
              {
                top: dot.top,
                left: dot.left,
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                animationDelay: dot.delay,
                "--dur": dot.duration,
              } as CSSProperties
            }
          />
        ))}

        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="relative flex size-[min(112vw,40rem)] items-center justify-center">
            <div
              aria-hidden
              className="absolute inset-0 animate-[loader-spin_52s_linear_infinite] rounded-full border border-gold/10"
            />
            <div
              aria-hidden
              className="absolute inset-[7.5%] animate-[loader-spin_38s_linear_infinite_reverse] rounded-full border border-dashed border-gold/20"
            />
            <div
              aria-hidden
              className="absolute inset-[11%] rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.2)_0%,rgba(1,65,28,0.24)_48%,transparent_74%)] blur-2xl"
            />

            <span
              aria-hidden
              className="absolute top-1/2 left-1/2 h-[64%] w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-gold/25 to-transparent"
            />
            <span
              aria-hidden
              className="absolute top-1/2 left-1/2 h-px w-[72%] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-gold/15 to-transparent"
            />

            <svg
              aria-hidden
              focusable="false"
              viewBox="0 0 100 100"
              fill="none"
              className="pointer-events-none absolute top-[10.5%] left-[10.5%] size-[79%] -rotate-90"
            >
              <circle
                cx="50"
                cy="50"
                r="48"
                stroke="currentColor"
                strokeWidth="0.55"
                className="text-gold/20"
              />
              <circle
                cx="50"
                cy="50"
                r="48"
                pathLength={100}
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeDasharray="100"
                strokeDashoffset={100 - progress}
                className="text-gold"
              />
              <circle cx={progressX} cy={progressY} r="2.8" className="fill-gold/25" />
              <circle cx={progressX} cy={progressY} r="1.15" className="fill-ivory" />
            </svg>

            <div
              className={cn(
                "relative z-20 animate-[loader-tilt_10s_ease-in-out_infinite] transition-opacity duration-500 ease-editorial [transform-style:preserve-3d]",
                closing ? "opacity-0" : "opacity-100",
              )}
            >
              <picture>
                <source srcSet="/loader.avif" type="image/avif" />
                <source srcSet="/loader.webp" type="image/webp" />
                <img
                  src="/loader.png"
                  alt="Painted portrait of Muhammad Ali Jinnah"
                  width={565}
                  height={600}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                  className="h-auto w-[min(122vw,46rem)] max-w-none drop-shadow-[0_32px_70px_rgba(0,0,0,0.6)] select-none"
                />
              </picture>
            </div>

            <div
              aria-hidden
              data-loader-flag
              className={cn(
                "pointer-events-none absolute top-1/2 left-[6%] z-30 aspect-square w-[22%] -translate-y-1/2 overflow-hidden rounded-full border border-gold/45 bg-pakistan-green shadow-[0_20px_50px_rgba(0,0,0,0.55),0_0_36px_rgba(198,161,91,0.18)] transition-[transform,opacity] duration-500 ease-editorial sm:left-[1%]",
                closing ? "scale-90 opacity-0" : "scale-100 opacity-100",
              )}
            >
              <PakistanFlagDisc className="size-full opacity-85 saturate-[0.9]" />
            </div>

            <span
              aria-hidden
              className="absolute top-[18%] right-[18%] z-30 size-1.5 rounded-full bg-gold shadow-[0_0_14px_rgba(198,161,91,0.9)]"
            />
            <span
              aria-hidden
              className="absolute bottom-[23%] left-[15%] z-30 size-1 rounded-full bg-gold/70 shadow-[0_0_10px_rgba(198,161,91,0.7)]"
            />

            <p className="absolute bottom-[1%] left-1/2 z-30 -translate-x-1/2 text-center text-kicker font-medium tracking-[0.26em] whitespace-nowrap text-gold/85 uppercase">
              Quaid-e-Azam
            </p>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 px-6 pb-6 sm:px-10 sm:pb-8">
          <div className="flex items-end justify-between gap-6">
            <div className="pb-1.5">
              <p className="text-kicker font-medium tracking-[0.24em] text-gold/85 uppercase">
                Preparing the archive
              </p>
              <p className="mt-1.5 text-[0.6875rem] tracking-[0.16em] text-ivory/55 uppercase">
                Muhammad Ali Jinnah · 1876–1948
              </p>
            </div>
            <p className="font-display text-[clamp(2.75rem,8vw,5.5rem)] leading-none text-ivory tabular-nums">
              {label}
              <span className="ml-1 align-super text-[0.34em] text-gold">%</span>
            </p>
          </div>

          <div className="relative mt-5 h-px w-full overflow-hidden bg-ivory/10">
            <div
              className="absolute inset-y-0 left-0 w-full origin-left bg-gold"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
            <div
              className="absolute top-0 h-px w-16 bg-ivory/80"
              style={{ left: `calc(${progress}% - 4rem)` }}
            />
          </div>
        </div>
      </div>

      <span className="sr-only">Preparing the archive</span>
    </div>
  );
}
