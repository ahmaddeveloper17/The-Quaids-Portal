import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { PageCTA } from "@/components/shared/PageCTA";
import { PageHeader } from "@/components/shared/PageHeader";
import { QUOTATIONS } from "@/content/quotations";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = getPageMetadata("vision");

const PRINCIPLE_NOTES = {
  Equality:
    "Citizenship, not community, is the foundation of the state. Jinnah's address placed the protection of every citizen's faith and person at the centre of public duty.",
  Justice:
    "Law and order are not abstractions. The first duty of government is to secure life, property, and religious belief so that citizens can live without fear.",
  Unity:
    "A single state requires a shared political language. The address insisted that all citizens begin from the same legal standing, whatever their background.",
  Welfare:
    "The measure of the new state is the condition of its ordinary people. Jinnah directed attention to the masses and the poor as the proper object of government.",
} as const;

const CARD_SURFACES = [
  "bg-deep-green text-ivory",
  "border border-charcoal/10 bg-white/55 text-charcoal",
  "border border-charcoal/10 bg-white/55 text-charcoal",
  "bg-pakistan-green text-ivory",
] as const;

export default function VisionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Principles"
        title="Vision & Quotations"
        description={PAGE_METADATA.vision.description}
        index="V"
      />

      <section
        aria-labelledby="vision-principles-title"
        className="section-light bg-ivory py-[var(--section-y)] text-charcoal"
      >
        <Container size="wide">
          <AnimatedSection className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-kicker font-medium text-gold-muted uppercase">
                <span aria-hidden className="h-px w-8 bg-gold-muted/60" />
                Four Principles
              </p>
              <h2 id="vision-principles-title" className="mt-5 font-display text-h2 text-charcoal">
                <RevealText text="A vision for a modern nation." />
              </h2>
              <p className="mt-5 max-w-xl text-base leading-[1.85] text-charcoal/70">
                These four passages come from Jinnah&apos;s Presidential Address to the First
                Constituent Assembly of Pakistan on 11 August 1947. Each quotation is reproduced
                from the official transcript.
              </p>
            </div>

            <nav
              aria-label="Principles"
              className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end"
            >
              {QUOTATIONS.map((quote) => (
                <a
                  key={quote.id}
                  href={`#${quote.id}`}
                  className="inline-flex h-8 items-center border border-charcoal/15 px-3 text-[0.625rem] font-medium tracking-[0.14em] text-charcoal/65 uppercase transition-colors hover:border-pakistan-green hover:text-pakistan-green"
                >
                  {quote.category}
                </a>
              ))}
            </nav>
          </AnimatedSection>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {QUOTATIONS.map((quote, index) => {
              const surface = CARD_SURFACES[index] ?? CARD_SURFACES[1];
              const isDark = index === 0 || index === 3;

              return (
                <AnimatedSection key={quote.id} id={quote.id} delay={(index % 2) * 0.07}>
                  <figure className={cn("flex h-full flex-col p-7 md:p-10", surface)}>
                    <figcaption
                      className={cn(
                        "flex flex-wrap items-center gap-x-3 gap-y-1 text-kicker font-medium uppercase",
                        isDark ? "text-gold" : "text-pakistan-green",
                      )}
                    >
                      <span>{quote.category}</span>
                      <span aria-hidden className="h-px w-5 bg-current opacity-30" />
                      <span
                        className={cn(
                          "tracking-[0.16em]",
                          isDark ? "text-ivory/65" : "text-charcoal/55",
                        )}
                      >
                        Principle {String(index + 1).padStart(2, "0")}
                      </span>
                    </figcaption>

                    <blockquote className="mt-6 flex-1">
                      <p
                        className={cn(
                          "font-display text-xl leading-[1.5] italic md:text-[1.55rem]",
                          isDark ? "text-ivory" : "text-charcoal",
                        )}
                      >
                        “{quote.text}”
                      </p>
                    </blockquote>

                    <p
                      className={cn(
                        "mt-7 border-t pt-5 text-sm leading-[1.8]",
                        isDark
                          ? "border-gold/15 text-ivory/70"
                          : "border-charcoal/10 text-charcoal/65",
                      )}
                    >
                      {PRINCIPLE_NOTES[quote.category]}
                    </p>

                    <div
                      className={cn(
                        "mt-5 border-t pt-5",
                        isDark ? "border-gold/15" : "border-charcoal/10",
                      )}
                    >
                      <p
                        className={cn(
                          "font-display text-base",
                          isDark ? "text-ivory" : "text-charcoal",
                        )}
                      >
                        {quote.attribution}
                      </p>
                      <p
                        className={cn(
                          "mt-1 text-xs leading-relaxed",
                          isDark ? "text-ivory/60" : "text-charcoal/60",
                        )}
                      >
                        {quote.context} · {quote.dateLabel}
                      </p>
                      <SourceLinks
                        ids={[quote.sourceId]}
                        tone={isDark ? "dark" : "light"}
                        className="mt-3"
                      />
                    </div>
                  </figure>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection className="mt-10 border-t border-charcoal/10 pt-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <p className="max-w-2xl text-xs leading-relaxed text-charcoal/65">
                The four quotations are taken verbatim from the National Assembly of Pakistan&apos;s
                official transcript of the 11 August 1947 address. The notes beside them are
                editorial explanations, not quotations.
              </p>
              <a
                href={QUOTATIONS[0]?.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-[0.6875rem] font-medium tracking-[0.14em] text-pakistan-green uppercase underline underline-offset-4 transition-colors hover:text-gold-muted"
              >
                Read the official transcript
              </a>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      <PageCTA
        eyebrow="Words in Action"
        title="A vision is tested by the state that inherits it."
        description="The speeches archive preserves the full context of the address, and the legacy page follows the final year of Jinnah's life and the national memory that followed."
        links={[
          { href: "/speeches", label: "Read the address", primary: true },
          { href: "/legacy", label: "Explore the legacy" },
        ]}
      />
    </>
  );
}
