"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { SectionKicker } from "@/components/shared/SectionKicker";
import { TIMELINE_PREVIEW_EVENTS } from "@/content/timeline";
import { cn } from "@/lib/utils";

const events = TIMELINE_PREVIEW_EVENTS;

export function TimelinePreview() {
  const [activeId, setActiveId] = useState<string>(events[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % events.length;
    } else if (event.key === "ArrowLeft") {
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
    <section
      id="timeline-preview"
      aria-labelledby="timeline-preview-title"
      className="section-light relative isolate scroll-mt-24 overflow-hidden bg-ivory py-[var(--section-y)] text-charcoal"
    >
      <Container size="wide">
        <AnimatedSection className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionKicker theme="onLight">Chronology · Selected Milestones</SectionKicker>
            <h2 id="timeline-preview-title" className="mt-5 font-display text-h2 text-charcoal">
              <RevealText text="A life measured in moments." />
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70">
              Eight milestones from seventy-two years — from a birth in Karachi to the founding of a
              nation. Select a year to follow the thread.
            </p>
          </div>
          <Link
            href="/timeline"
            className="group inline-flex shrink-0 items-center gap-3 self-start text-xs font-medium tracking-[0.16em] text-pakistan-green uppercase transition-colors hover:text-gold-muted lg:self-auto lg:pb-1"
          >
            Open the full timeline
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </Link>
        </AnimatedSection>

        <div className="mt-12 md:mt-16">
          <div
            role="tablist"
            aria-label="Timeline milestones"
            className="flex [scrollbar-width:none] gap-1 overflow-x-auto border-b border-charcoal/15 pb-px [&::-webkit-scrollbar]:hidden"
          >
            {events.map((event, index) => {
              const selected = event.id === activeId;

              return (
                <button
                  key={event.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`timeline-tab-${event.id}`}
                  aria-selected={selected}
                  aria-controls={`timeline-panel-${event.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(event.id)}
                  onKeyDown={(keyboardEvent) => handleKeyDown(keyboardEvent, index)}
                  className={cn(
                    "group relative flex shrink-0 flex-col items-start gap-0.5 px-4 pt-2 pb-4 text-left transition-colors duration-300 first:pl-0 md:px-5 md:first:pl-0",
                    selected ? "text-charcoal" : "text-charcoal/60 hover:text-charcoal/85",
                  )}
                >
                  <span
                    className={cn(
                      "font-display text-2xl leading-none transition-colors md:text-[1.75rem]",
                      selected ? "text-pakistan-green" : "text-current",
                    )}
                  >
                    {event.year}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-0 -bottom-px h-[2px] origin-left bg-pakistan-green transition-transform duration-500 ease-editorial",
                      selected ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-8 md:mt-10">
            {events.map((event, index) => {
              const selected = event.id === activeId;
              const related = event.relatedIds.flatMap((relatedId) =>
                events.filter((candidate) => candidate.id === relatedId),
              );

              return (
                <div
                  key={event.id}
                  role="tabpanel"
                  id={`timeline-panel-${event.id}`}
                  aria-labelledby={`timeline-tab-${event.id}`}
                  hidden={!selected}
                  tabIndex={0}
                  className="outline-none"
                >
                  <div className="grid border border-gold/20 bg-deep-green text-ivory lg:grid-cols-[0.82fr_1.18fr]">
                    <div className="flex flex-col border-b border-gold/15 p-8 md:p-12 lg:border-r lg:border-b-0">
                      <p className="text-kicker font-medium text-gold uppercase">
                        Milestone {String(index + 1).padStart(2, "0")} /{" "}
                        {String(events.length).padStart(2, "0")}
                      </p>
                      <p className="mt-6 font-display text-[clamp(4rem,8vw,7rem)] leading-[0.85] text-gold">
                        {event.year}
                      </p>
                      <p className="mt-5 text-kicker font-medium text-ivory/70 uppercase">
                        {event.dateLabel}
                      </p>
                    </div>

                    <div className="flex flex-col justify-between gap-8 p-8 md:p-12">
                      <div>
                        <h3 className="max-w-lg font-display text-h3 text-ivory">{event.title}</h3>
                        <p className="mt-5 max-w-xl text-sm leading-[1.85] text-ivory/75 md:text-base">
                          {event.description}
                        </p>

                        {related.length ? (
                          <div className="mt-7 flex flex-wrap items-center gap-2.5">
                            <span className="mr-1 text-kicker font-medium text-ivory/65 uppercase">
                              Related
                            </span>
                            {related.map((relatedEvent) => (
                              <button
                                key={relatedEvent.id}
                                type="button"
                                onClick={() => setActiveId(relatedEvent.id)}
                                className="inline-flex h-8 items-center gap-2 border border-gold/25 px-3 text-[0.6875rem] tracking-[0.1em] text-ivory/80 uppercase transition-colors hover:border-gold/60 hover:text-gold"
                              >
                                {relatedEvent.year}
                                <span aria-hidden>·</span>
                                <span>{relatedEvent.title}</span>
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      <div className="flex flex-col gap-4 border-t border-gold/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <SourceLinks ids={event.sourceIds} />
                        <Link
                          href="/timeline"
                          className="group inline-flex shrink-0 items-center gap-2 text-[0.6875rem] font-medium tracking-[0.16em] text-gold uppercase transition-colors hover:text-gold-light"
                        >
                          View in timeline
                          <ArrowRight
                            aria-hidden
                            className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                            strokeWidth={1.75}
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
