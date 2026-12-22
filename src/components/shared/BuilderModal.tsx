"use client";

import { ArrowRight, Building2, GraduationCap, Sparkles, User, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { PakistanFlagDisc } from "@/components/shared/PakistanFlagDisc";
import { LANDING_REVEAL_EVENT } from "@/lib/events";
import { cn } from "@/lib/utils";

const BUILDER_DETAILS = [
  {
    icon: User,
    label: "Name",
    value: "Muhammad Ahmad Mujtaba",
  },
  {
    icon: GraduationCap,
    label: "Program",
    value: "Data Science — 3rd Semester",
  },
  {
    icon: Building2,
    label: "University",
    value: "Muhammad Nawaz Sharif University of Agriculture, Multan",
  },
  {
    icon: Sparkles,
    label: "Theme",
    value: "Quaid-e-Azam Day",
  },
] as const;

export function BuilderModal() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | undefined>(undefined);

  const close = useCallback(() => {
    setOpen(false);

    if (closeTimerRef.current !== undefined) {
      window.clearTimeout(closeTimerRef.current);
    }

    closeTimerRef.current = window.setTimeout(() => setMounted(false), 380);
  }, []);

  useEffect(() => {
    let scheduled = false;
    let showTimer: number | undefined;
    let fallbackTimer: number | undefined;

    const reveal = () => {
      if (scheduled) {
        return;
      }

      scheduled = true;
      showTimer = window.setTimeout(() => {
        setMounted(true);
        window.requestAnimationFrame(() => setOpen(true));
      }, 380);
    };

    const isHome = window.location.pathname === "/";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isHome && !reducedMotion) {
      window.addEventListener(LANDING_REVEAL_EVENT, reveal, { once: true });
      fallbackTimer = window.setTimeout(reveal, 4200);
    } else {
      fallbackTimer = window.setTimeout(reveal, isHome ? 700 : 650);
    }

    return () => {
      window.removeEventListener(LANDING_REVEAL_EVENT, reveal);
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
      }
      if (showTimer !== undefined) {
        window.clearTimeout(showTimer);
      }
      if (closeTimerRef.current !== undefined) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])",
      );

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [close, open]);

  if (!mounted) {
    return null;
  }

  return (
    <div
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed inset-0 z-[var(--z-modal)] flex items-center justify-center px-4 py-6 sm:px-6",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
    >
      <div
        aria-hidden
        onClick={close}
        className={cn(
          "absolute inset-0 bg-deep-green/88 backdrop-blur-md transition-opacity duration-500 ease-editorial",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        data-lenis-prevent
        className={cn(
          "relative max-h-[min(88vh,44rem)] w-full max-w-xl overflow-y-auto overscroll-contain border border-gold/25 bg-[#071f17] text-ivory shadow-[0_32px_100px_rgba(0,0,0,0.6)] transition-[opacity,transform] duration-500 ease-editorial",
          open ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-[0.98] opacity-0",
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(198,161,91,0.16)_0%,transparent_48%),linear-gradient(180deg,rgba(1,65,28,0.4)_0%,transparent_42%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"
        />

        <div className="relative p-6 sm:p-9">
          <div className="flex items-start justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="size-14 shrink-0 drop-shadow-[0_10px_24px_rgba(0,0,0,0.4)]">
                <PakistanFlagDisc className="size-full" />
              </div>
              <div>
                <p className="text-kicker font-medium tracking-[0.22em] text-gold/85 uppercase">
                  About This Project
                </p>
                <p className="mt-1.5 text-xs tracking-[0.16em] text-ivory/55 uppercase">
                  Quaid-e-Azam Day
                </p>
              </div>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              aria-label="Close about dialog"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/20 text-ivory/70 transition-colors hover:border-gold/50 hover:bg-gold/10 hover:text-gold focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none"
            >
              <X aria-hidden className="size-4" strokeWidth={1.5} />
            </button>
          </div>

          <h2
            id={titleId}
            className="mt-7 font-display text-[clamp(1.8rem,4vw,2.5rem)] leading-[1.08] tracking-[-0.01em] text-ivory"
          >
            Built by <span className="text-gold">Muhammad Ahmad Mujtaba</span>
          </h2>
          <p id={descriptionId} className="mt-3 max-w-md text-sm leading-relaxed text-ivory/70">
            A digital tribute to the life, leadership, and legacy of Muhammad Ali Jinnah, created
            for Quaid-e-Azam Day.
          </p>

          <div className="mt-7 divide-y divide-gold/10 border-y border-gold/15">
            {BUILDER_DETAILS.map((detail) => {
              const Icon = detail.icon;

              return (
                <div key={detail.label} className="flex items-start gap-4 py-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/20 bg-gold/5 text-gold">
                    <Icon aria-hidden className="size-4" strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.625rem] font-medium tracking-[0.2em] text-gold/70 uppercase">
                      {detail.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ivory/90">{detail.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.625rem] font-medium tracking-[0.22em] text-ivory/45 uppercase">
              The Quaid&apos;s Portal
            </p>
            <button
              type="button"
              onClick={close}
              className="inline-flex items-center justify-center gap-2.5 rounded-editorial bg-gold px-5 py-3 text-xs font-medium tracking-[0.18em] text-deep-green uppercase transition-colors hover:bg-gold-light focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071f17] focus-visible:outline-none"
            >
              Enter the Portal
              <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
