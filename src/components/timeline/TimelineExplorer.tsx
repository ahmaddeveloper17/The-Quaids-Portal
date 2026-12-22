"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { SourceLinks } from "@/components/home/SourceLinks";
import { FULL_TIMELINE_EVENTS } from "@/content/full-timeline";
import { cn } from "@/lib/utils";

const events = FULL_TIMELINE_EVENTS;

export function TimelineExplorer() {
  const [activeId, setActiveId] = useState<string>(events[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = Math.max(
    0,
    events.findIndex((event) => event.id === activeId),
  );
  const activeEvent = events[activeIndex] ?? events[0];
  const related = activeEvent.relatedIds.flatMap((relatedId) =>
    events.filter((candidate) => candidate.id === relatedId),
  );

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (events.some((event) => event.id === hash)) {
        setActiveId(hash);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const select = (id: string) => setActiveId(id);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % events.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + events.length) % events.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = events.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextEvent = events[nextIndex];

    if (!nextEvent) {
      return;
    }

    setActiveId(nextEvent.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[0.34fr_0.66fr] lg:gap-10">
      <div>
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-charcoal/15 pb-3">
          <p className="text-kicker font-medium text-gold-muted uppercase">
            {String(activeIndex + 1).padStart(2, "0")} / {String(events.length).padStart(2, "0")}
          </p>
          <p className="text-[0.6875rem] tracking-[0.14em] text-charcoal/60 uppercase">
            Select a milestone
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Timeline milestones"
          aria-orientation="vertical"
          className="max-h-[24rem] overflow-y-auto pr-1 lg:max-h-[38rem]"
        >
          <ol className="space-y-1">
            {events.map((event, index) => {
              const selected = event.id === activeId;

              return (
                <li key={event.id} id={event.id}>
                  <button
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`full-timeline-tab-${event.id}`}
                    aria-selected={selected}
                    aria-controls={`full-timeline-panel-${event.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(event.id)}
                    onKeyDown={(keyboardEvent) => handleKeyDown(keyboardEvent, index)}
                    className={cn(
                      "group flex w-full items-baseline gap-4 border-l-2 px-4 py-3 text-left transition-colors duration-300",
                      selected
                        ? "border-pakistan-green bg-white/70 text-charcoal"
                        : "border-charcoal/10 text-charcoal/65 hover:border-gold/60 hover:bg-white/45 hover:text-charcoal",
                    )}
                  >
                    <span
                      className={cn(
                        "w-12 shrink-0 font-display text-lg leading-none",
                        selected ? "text-pakistan-green" : "text-current",
                      )}
                    >
                      {event.year}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm leading-snug font-medium">{event.title}</span>
                      <span className="mt-0.5 block text-[0.625rem] tracking-[0.12em] uppercase opacity-70">
                        {event.dateLabel}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div
        role="tabpanel"
        id={`full-timeline-panel-${activeEvent.id}`}
        aria-labelledby={`full-timeline-tab-${activeEvent.id}`}
        tabIndex={0}
        className="outline-none"
      >
        <article className="flex h-full flex-col border border-gold/20 bg-deep-green p-7 text-ivory md:p-10 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-kicker font-medium text-gold uppercase">
              Milestone {String(activeIndex + 1).padStart(2, "0")}
            </p>
            <p className="text-[0.6875rem] tracking-[0.16em] text-ivory/65 uppercase">
              {activeEvent.dateLabel}
            </p>
          </div>

          <p className="mt-6 font-display text-[clamp(4rem,9vw,7.5rem)] leading-[0.82] text-gold">
            {activeEvent.year}
          </p>

          <h2 className="mt-6 max-w-xl font-display text-h3 text-ivory">{activeEvent.title}</h2>
          <p className="mt-5 max-w-2xl text-sm leading-[1.9] text-ivory/75 md:text-base">
            {activeEvent.description}
          </p>

          {related.length ? (
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <span className="mr-1 text-kicker font-medium text-ivory/65 uppercase">Related</span>
              {related.map((relatedEvent) => (
                <button
                  key={relatedEvent.id}
                  type="button"
                  onClick={() => select(relatedEvent.id)}
                  className="inline-flex h-8 items-center gap-2 border border-gold/25 px-3 text-[0.6875rem] tracking-[0.1em] text-ivory/80 uppercase transition-colors hover:border-gold/60 hover:text-gold"
                >
                  {relatedEvent.year}
                  <span aria-hidden>·</span>
                  <span>{relatedEvent.title}</span>
                </button>
              ))}
            </div>
          ) : null}

          <div className="mt-auto flex flex-col gap-5 border-t border-gold/15 pt-6">
            <SourceLinks ids={activeEvent.sourceIds} />
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() =>
                  select(
                    events[(activeIndex - 1 + events.length) % events.length]?.id ?? events[0].id,
                  )
                }
                className="inline-flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.16em] text-gold uppercase transition-colors hover:text-gold-light"
              >
                <ArrowLeft aria-hidden className="size-3.5" strokeWidth={1.75} />
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  select(events[(activeIndex + 1) % events.length]?.id ?? events[0].id)
                }
                className="inline-flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.16em] text-gold uppercase transition-colors hover:text-gold-light"
              >
                Next
                <ArrowRight aria-hidden className="size-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
