import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { SectionKicker } from "@/components/shared/SectionKicker";
import { QUOTATIONS } from "@/content/quotations";
import { cn } from "@/lib/utils";

const CARD_SURFACES = [
  {
    card: "border-gold/25 bg-deep-green text-ivory",
    quote: "text-ivory",
    muted: "text-ivory/65",
    category: "text-gold-light",
    sourceTone: "dark" as const,
    mark: "text-gold/20",
  },
  {
    card: "border-charcoal/10 bg-white/55 text-charcoal",
    quote: "text-charcoal",
    muted: "text-charcoal/65",
    category: "text-pakistan-green",
    sourceTone: "light" as const,
    mark: "text-pakistan-green/15",
  },
  {
    card: "border-charcoal/10 bg-white/55 text-charcoal",
    quote: "text-charcoal",
    muted: "text-charcoal/65",
    category: "text-pakistan-green",
    sourceTone: "light" as const,
    mark: "text-pakistan-green/15",
  },
  {
    card: "border-gold/20 bg-pakistan-green text-ivory",
    quote: "text-ivory",
    muted: "text-ivory/65",
    category: "text-gold-light",
    sourceTone: "dark" as const,
    mark: "text-gold/20",
  },
] as const;

const CARD_SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"] as const;
const FOLIOS = ["I", "II", "III", "IV"] as const;

export function VisionWall() {
  return (
    <section
      id="vision-wall"
      aria-labelledby="vision-wall-title"
      className="section-light relative isolate scroll-mt-24 overflow-hidden bg-ivory py-[var(--section-y)] text-charcoal"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_10%,_rgba(1,65,28,0.07),_transparent_48%),radial-gradient(ellipse_at_90%_90%,_rgba(198,161,91,0.14),_transparent_48%)]"
      />

      <Container size="wide">
        <AnimatedSection className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionKicker theme="onLight">V · Vision &amp; Principles</SectionKicker>
            <h2 id="vision-wall-title" className="mt-5 font-display text-h2 text-charcoal">
              <RevealText text="A vision for a modern nation." />
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/70">
              Four principles drawn from Jinnah&apos;s address to the first Constituent Assembly on
              11 August 1947 — equality, justice, unity, and the welfare of the people.
            </p>
          </div>
          <Link
            href="/vision"
            className="group inline-flex shrink-0 items-center gap-3 self-start text-xs font-medium tracking-[0.18em] text-pakistan-green uppercase transition-colors hover:text-gold-muted lg:self-auto lg:pb-1"
          >
            Explore the vision
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </Link>
        </AnimatedSection>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-12">
          {QUOTATIONS.map((quote, index) => {
            const surface = CARD_SURFACES[index] ?? CARD_SURFACES[1];
            const span = CARD_SPANS[index] ?? "lg:col-span-6";
            const folio = FOLIOS[index] ?? String(index + 1);

            return (
              <AnimatedSection key={quote.id} delay={index * 0.07} className={cn("h-full", span)}>
                <figure
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden border p-7 shadow-soft md:p-9",
                    surface.card,
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute top-5 right-6 font-display text-5xl leading-none select-none md:text-6xl",
                      surface.mark,
                    )}
                  >
                    {folio}
                  </span>

                  <figcaption className="relative flex items-center gap-3 pr-14 text-[0.625rem] font-medium tracking-[0.24em] uppercase">
                    <span className={surface.category}>{quote.category}</span>
                    <span aria-hidden className="h-px w-6 bg-current opacity-25" />
                    <span className={cn(surface.muted)}>
                      Principle {String(index + 1).padStart(2, "0")}
                    </span>
                  </figcaption>

                  <blockquote className="relative mt-6 flex-1">
                    <p
                      className={cn(
                        "font-display leading-[1.45] italic",
                        surface.quote,
                        index === 0 ? "text-xl md:text-[1.65rem]" : "text-lg md:text-[1.3rem]",
                      )}
                    >
                      “{quote.text}”
                    </p>
                  </blockquote>

                  <div className="relative mt-8 border-t border-current/10 pt-5">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className={cn(
                          "mt-2 h-px w-8 shrink-0",
                          surface.sourceTone === "dark" ? "bg-gold/70" : "bg-pakistan-green/50",
                        )}
                      />
                      <div>
                        <p className="font-display text-base">{quote.attribution}</p>
                        <p className={cn("mt-1 text-xs leading-relaxed", surface.muted)}>
                          {quote.context} · {quote.dateLabel}
                        </p>
                      </div>
                    </div>
                    <SourceLinks
                      ids={[quote.sourceId]}
                      tone={surface.sourceTone}
                      className="mt-4"
                    />
                  </div>
                </figure>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection
          delay={0.1}
          className="mt-8 flex flex-col gap-3 border-t border-charcoal/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-2xl text-xs leading-relaxed text-charcoal/60">
            All four quotations are taken verbatim from the official transcript of the Presidential
            Address to the First Constituent Assembly of Pakistan, 11 August 1947, published by the
            National Assembly of Pakistan.
          </p>
          <a
            href={QUOTATIONS[0]?.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-[0.6875rem] font-medium tracking-[0.16em] text-pakistan-green uppercase underline underline-offset-4 transition-colors hover:text-gold-muted"
          >
            Read the transcript
          </a>
        </AnimatedSection>
      </Container>
    </section>
  );
}
