"use client";

import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { ANNIVERSARY_LABEL, NAV_LINKS, SITE_TAGLINE } from "@/lib/constants";
import { cn, formatIndex } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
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
      previouslyFocusedRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[var(--z-overlay)] xl:hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-deep-green/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-gold/15 bg-deep-green text-ivory shadow-deep"
      >
        <div className="flex h-[var(--header-height)] shrink-0 items-center justify-between border-b border-gold/15 px-6">
          <span className="font-display text-lg tracking-[0.16em] uppercase">The Legacy</span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex size-11 items-center justify-center rounded-editorial border border-gold/25 transition-colors hover:border-gold/60 hover:text-gold"
          >
            <X aria-hidden className="size-5" strokeWidth={1.5} />
          </button>
        </div>

        <nav
          aria-label="Mobile"
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain px-6 py-6"
        >
          <ol className="divide-y divide-gold/10">
            {NAV_LINKS.map((link, index) => {
              const isActive = pathname === link.href;

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group flex items-baseline justify-between gap-4 py-4 font-display text-2xl transition-colors",
                      isActive ? "text-gold" : "text-ivory hover:text-gold",
                    )}
                  >
                    <span>{link.label}</span>
                    <span className="flex items-center gap-3 font-body text-[0.625rem] tracking-[0.22em] text-ivory/40 uppercase transition-colors group-hover:text-gold/70">
                      {formatIndex(index + 1)}
                      <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.5} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="shrink-0 border-t border-gold/15 px-6 py-6">
          <p className="text-[0.625rem] tracking-[0.24em] text-gold/80 uppercase">
            {ANNIVERSARY_LABEL}
          </p>
          <p className="mt-2 font-display text-base text-ivory/70 italic">{SITE_TAGLINE}</p>
        </div>
      </div>
    </div>
  );
}
