"use client";

import { useState } from "react";

import { SourceLinks } from "@/components/home/SourceLinks";
import { ImageWithCredit } from "@/components/shared/ImageWithCredit";
import { MUSEUM_ARTIFACTS } from "@/content/museum";
import { cn } from "@/lib/utils";

const FILTERS = [
  "All",
  "Photography",
  "Newspapers",
  "Historical Maps",
  "Political Documents",
  "Letters & Correspondence",
  "Personal Artifacts",
] as const;

type Filter = (typeof FILTERS)[number];

export function MuseumGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const artifacts =
    filter === "All"
      ? MUSEUM_ARTIFACTS
      : MUSEUM_ARTIFACTS.filter((artifact) => artifact.category === filter);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter museum collection by category"
        className="flex flex-wrap items-center gap-2 border-b border-gold/15 pb-5"
      >
        {FILTERS.map((option) => {
          const count =
            option === "All"
              ? MUSEUM_ARTIFACTS.length
              : MUSEUM_ARTIFACTS.filter((artifact) => artifact.category === option).length;
          const selected = option === filter;

          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(option)}
              className={cn(
                "inline-flex h-9 items-center gap-2 border px-3.5 text-[0.6875rem] font-medium tracking-[0.12em] uppercase transition-colors duration-300",
                selected
                  ? "border-gold bg-gold text-deep-green"
                  : "border-gold/25 text-ivory/75 hover:border-gold/60 hover:text-gold-light",
              )}
            >
              {option}
              <span
                className={cn(
                  "text-[0.625rem] tabular-nums",
                  selected ? "text-deep-green/70" : "text-ivory/45",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-xs tracking-[0.14em] text-ivory/60 uppercase" aria-live="polite">
        Showing {artifacts.length} {artifacts.length === 1 ? "object" : "objects"}
        {filter === "All" ? " from the collection" : ` in ${filter}`}
      </p>

      <div className="mt-8 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {artifacts.map((artifact) => {
          const isPaper =
            artifact.category === "Historical Maps" || artifact.category === "Newspapers";

          return (
            <article key={artifact.id} id={artifact.slug} className="group flex flex-col">
              <div
                className={cn(
                  "border p-2",
                  isPaper
                    ? "border-charcoal/10 bg-[#e7dfcf] p-4 sm:p-6"
                    : "border-gold/15 bg-[#0a1f18]",
                )}
              >
                <ImageWithCredit
                  src={artifact.image.src}
                  alt={artifact.image.alt}
                  width={artifact.image.width}
                  height={artifact.image.height}
                  sizes="(min-width: 768px) 46vw, 94vw"
                  className={cn(
                    "aspect-[4/3] w-full transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.025]",
                    isPaper ? "object-contain" : "object-cover saturate-[0.84]",
                  )}
                  containerClassName="[&_figcaption]:px-1 [&_figcaption]:text-ivory/65"
                  caption={artifact.credit.sourceTitle}
                  credit={`${artifact.credit.license} · ${artifact.credit.institution}`}
                  creditUrl={artifact.credit.sourceUrl}
                />
              </div>

              <div className="flex flex-1 flex-col pt-5">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[0.6875rem] font-medium tracking-[0.16em] uppercase">
                  <span className="text-gold">{artifact.category}</span>
                  <span className="text-ivory/65">{artifact.dateLabel}</span>
                </div>

                <h2 className="mt-3 font-display text-2xl leading-snug text-ivory">
                  {artifact.title}
                </h2>
                <p className="mt-3 text-sm leading-[1.8] text-ivory/75">{artifact.description}</p>

                <div className="mt-auto flex flex-col gap-3 border-t border-gold/10 pt-5">
                  <p className="text-[0.6875rem] leading-relaxed text-ivory/60">
                    {artifact.credit.author} · {artifact.credit.institution}
                    {artifact.credit.modifications ? ` · ${artifact.credit.modifications}` : ""}
                  </p>
                  <SourceLinks ids={artifact.sourceIds} className="mt-1" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
