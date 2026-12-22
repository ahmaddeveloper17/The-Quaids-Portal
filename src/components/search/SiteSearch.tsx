"use client";

import { ArrowUpRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

import { cn, formatIndex } from "@/lib/utils";
import { searchSite } from "@/lib/search";

const QUICK_SEARCHES = [
  "Lahore Resolution",
  "14 August 1947",
  "Mazar-e-Quaid",
  "Fourteen Points",
] as const;

type SiteSearchProps = {
  open: boolean;
  onClose: () => void;
};

export function SiteSearch({ open, onClose }: SiteSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  const results = useMemo(() => searchSite(query, 10), [query]);
  const activeResult = results[activeIndex];
  const hasQuery = query.trim().length > 0;

  useEffect(() => {
    if (!open) {
      return;
    }

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 70);

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), input:not([disabled])",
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

  useEffect(() => {
    if (!open || !activeResult) {
      return;
    }

    document
      .getElementById(`site-search-result-${activeIndex}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, activeResult, open]);

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + results.length) % results.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(results.length - 1);
    } else if (event.key === "Enter" && activeResult) {
      event.preventDefault();
      router.push(activeResult.href);
      onClose();
    }
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
  };

  return (
    <div
      aria-hidden={!open}
      inert={!open}
      data-open={open}
      className={cn(
        "fixed inset-0 z-[var(--z-modal)] flex items-start justify-center px-4 pt-[8vh] sm:px-6 sm:pt-[12vh]",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
    >
      <div
        aria-hidden
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-deep-green/85 backdrop-blur-md transition-opacity duration-500 ease-editorial",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-search-title"
        className={cn(
          "relative w-full max-w-2xl overflow-hidden border border-gold/25 bg-[#071f17] text-ivory shadow-deep transition-[opacity,transform] duration-500 ease-editorial",
          open ? "translate-y-0 scale-100 opacity-100" : "-translate-y-4 scale-[0.98] opacity-0",
        )}
      >
        <h2 id="site-search-title" className="sr-only">
          Search the website
        </h2>

        <div className="flex items-center gap-3 border-b border-gold/15 px-4 py-3 sm:px-5">
          <Search aria-hidden className="size-5 shrink-0 text-gold" strokeWidth={1.5} />
          <label htmlFor="site-search-input" className="sr-only">
            Search pages, chapters, speeches, timeline events, places, and sources
          </label>
          <input
            ref={inputRef}
            id="site-search-input"
            type="search"
            value={query}
            onChange={(event) => handleQueryChange(event.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search the website…"
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-controls="site-search-results"
            aria-expanded={hasQuery}
            aria-autocomplete="list"
            aria-activedescendant={activeResult ? `site-search-result-${activeIndex}` : undefined}
            className="min-w-0 flex-1 bg-transparent py-2 text-base text-ivory placeholder:text-ivory/35 focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                handleQueryChange("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="grid size-8 shrink-0 place-items-center rounded-full text-ivory/50 transition-colors hover:bg-ivory/5 hover:text-gold focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none"
            >
              <X aria-hidden className="size-4" strokeWidth={1.5} />
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="grid size-8 shrink-0 place-items-center rounded-full border border-gold/20 text-ivory/70 transition-colors hover:border-gold/50 hover:bg-gold/10 hover:text-gold focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none"
          >
            <X aria-hidden className="size-4" strokeWidth={1.5} />
          </button>
        </div>

        <div
          data-lenis-prevent
          className="max-h-[min(58vh,32rem)] overflow-y-auto overscroll-contain p-2 sm:p-3"
        >
          <p className="sr-only" aria-live="polite">
            {hasQuery
              ? `${results.length} ${results.length === 1 ? "result" : "results"} found`
              : ""}
          </p>

          {!hasQuery ? (
            <div className="px-4 py-7 sm:px-5 sm:py-9">
              <p className="text-kicker font-medium text-gold uppercase">Search the archive</p>
              <p className="mt-3 max-w-md font-display text-2xl leading-snug text-ivory">
                Find a person, place, speech, or turning point.
              </p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-ivory/60">
                Search across biography chapters, timeline milestones, speeches, museum objects,
                historical places, and source notes.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {QUICK_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      handleQueryChange(term);
                      inputRef.current?.focus();
                    }}
                    className="border border-gold/25 px-3 py-2 text-[0.6875rem] font-medium tracking-[0.1em] text-ivory/70 uppercase transition-colors hover:border-gold/60 hover:bg-gold/10 hover:text-gold-light focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            <ul
              id="site-search-results"
              role="listbox"
              aria-label="Search results"
              className="space-y-1"
            >
              {results.map((entry, index) => {
                const selected = index === activeIndex;

                return (
                  <li key={entry.id} role="presentation">
                    <Link
                      id={`site-search-result-${index}`}
                      href={entry.href}
                      role="option"
                      aria-selected={selected}
                      onClick={onClose}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={cn(
                        "group flex items-start gap-3 rounded-editorial px-3 py-3 transition-colors duration-200 sm:gap-4 sm:px-4",
                        selected ? "bg-gold/10" : "hover:bg-ivory/[0.04]",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid size-7 shrink-0 place-items-center border font-body text-[0.625rem] tracking-[0.08em] transition-colors",
                          selected
                            ? "border-gold bg-gold text-deep-green"
                            : "border-gold/20 text-gold/80",
                        )}
                      >
                        {formatIndex(index + 1)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.625rem] font-medium tracking-[0.14em] text-gold/80 uppercase">
                          {entry.category}
                        </span>
                        <span
                          className={cn(
                            "mt-1 block font-display text-lg leading-snug transition-colors sm:text-xl",
                            selected ? "text-gold-light" : "text-ivory group-hover:text-gold-light",
                          )}
                        >
                          {entry.title}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-ivory/60">
                          {entry.description}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className={cn(
                          "mt-1 size-4 shrink-0 transition-all duration-300",
                          selected
                            ? "translate-x-0.5 -translate-y-0.5 text-gold"
                            : "text-ivory/30 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold",
                        )}
                        strokeWidth={1.5}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-4 py-9 text-center sm:px-5">
              <p className="font-display text-2xl text-ivory">No matches found</p>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ivory/60">
                Nothing matched “{query.trim()}”. Try a broader term such as Karachi, 1947, Lahore,
                or Constituent Assembly.
              </p>
            </div>
          )}
        </div>

        <div className="hidden items-center justify-between gap-4 border-t border-gold/15 px-5 py-3 text-[0.625rem] tracking-[0.12em] text-ivory/45 uppercase sm:flex">
          <span>↑ ↓ Navigate</span>
          <span>Enter Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
