"use client";

import { ArrowUpRight, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef } from "react";

import { ANNIVERSARY_LABEL, NAV_LINKS, SITE_TAGLINE } from "@/lib/constants";
import { cn, formatIndex } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
  activeHref?: string | null;
  activeCurrent?: "page" | "location";
};

export function MobileMenu({
  open,
  onClose,
  onOpenSearch,
  activeHref = null,
  activeCurrent = "page",
}: MobileMenuProps) {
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

  return (
    <div
      aria-hidden={!open}
      inert={!open}
      data-open={open}
      className={cn(
        "fixed inset-0 z-[var(--z-overlay)] overflow-hidden xl:hidden",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
    >
      <div
        aria-hidden
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-deep-green/80 backdrop-blur-sm transition-opacity duration-500 ease-editorial",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-gold/15 bg-deep-green text-ivory shadow-deep transition-transform duration-700 ease-editorial will-change-transform",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-[var(--header-height)] shrink-0 items-center justify-between border-b border-gold/15 px-6">
          <span className="font-display text-lg tracking-[0.14em] whitespace-nowrap uppercase">
            The Quaid&apos;s Portal
          </span>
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
              const isActive = activeHref
                ? link.href === activeHref
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
              const itemStyle = open ? { transitionDelay: `${120 + index * 35}ms` } : undefined;

              return (
                <Fragment key={link.href}>
                  <li
                    style={itemStyle}
                    className={cn(
                      "transition-[opacity,transform] duration-500 ease-editorial",
                      open ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0",
                    )}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={isActive ? activeCurrent : undefined}
                      className={cn(
                        "group -mx-3 flex items-baseline justify-between gap-4 rounded-editorial px-3 py-4 font-display text-2xl transition-colors duration-300",
                        isActive
                          ? "bg-gold/10 text-gold"
                          : "text-ivory hover:bg-ivory/[0.04] hover:text-gold-light",
                      )}
                    >
                      <span>{link.label}</span>
                      <span
                        className={cn(
                          "flex items-center gap-3 font-body text-[0.625rem] tracking-[0.22em] uppercase transition-all duration-300 group-hover:gap-4",
                          isActive ? "text-gold/80" : "text-ivory/60 group-hover:text-gold/80",
                        )}
                      >
                        {formatIndex(index + 1)}
                        <ArrowUpRight
                          aria-hidden
                          className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.5}
                        />
                      </span>
                    </Link>
                  </li>

                  {link.href === "/legacy" ? (
                    <li
                      style={
                        open ? { transitionDelay: `${120 + (index + 0.5) * 35}ms` } : undefined
                      }
                      className={cn(
                        "transition-[opacity,transform] duration-500 ease-editorial",
                        open ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0",
                      )}
                    >
                      <button
                        type="button"
                        onClick={onOpenSearch}
                        className="group -mx-3 flex w-[calc(100%+1.5rem)] items-center justify-between gap-4 rounded-editorial px-3 py-4 text-left font-display text-2xl text-ivory transition-colors duration-300 hover:bg-ivory/[0.04] hover:text-gold-light"
                      >
                        <span className="flex items-center gap-3">
                          <Search aria-hidden className="size-5 text-gold" strokeWidth={1.5} />
                          Search
                        </span>
                        <span className="flex items-center gap-3 font-body text-[0.625rem] tracking-[0.22em] text-ivory/60 uppercase transition-all duration-300 group-hover:text-gold/80">
                          The archive
                          <ArrowUpRight
                            aria-hidden
                            className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.5}
                          />
                        </span>
                      </button>
                    </li>
                  ) : null}
                </Fragment>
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
