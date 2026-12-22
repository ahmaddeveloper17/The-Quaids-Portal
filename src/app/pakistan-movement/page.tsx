import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { ImageWithCredit } from "@/components/shared/ImageWithCredit";
import { PageCTA } from "@/components/shared/PageCTA";
import { PageHeader } from "@/components/shared/PageHeader";
import { MOVEMENT_CHAPTERS } from "@/content/movement";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = getPageMetadata("pakistan-movement");

const MOVEMENT_FACTS = [
  { value: "1906", label: "Muslim League founded at Dhaka" },
  { value: "1940", label: "Lahore Resolution adopted" },
  { value: "1947", label: "Pakistan becomes independent" },
] as const;

export default function PakistanMovementPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Struggle"
        title="The Pakistan Movement"
        description={PAGE_METADATA["pakistan-movement"].description}
        index="III"
      />

      <section className="relative isolate overflow-hidden bg-deep-green py-20 text-ivory md:py-28">
        <Container size="wide">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <AnimatedSection>
              <p className="flex items-center gap-3 text-kicker font-medium text-gold uppercase">
                <span aria-hidden className="h-px w-8 bg-gold/60" />
                From Safeguards to Statehood
              </p>
              <h2 className="mt-5 max-w-3xl font-display text-h2 text-ivory">
                <RevealText text="A political campaign that redrew a subcontinent." />
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-[1.9] text-ivory/75">
                The Pakistan Movement was not a single event but a sequence of arguments,
                negotiations, elections, and failures. Its leaders began by seeking constitutional
                safeguards for Muslims within British India. By 1940 the All-India Muslim League had
                adopted the demand for independent states, and by 1947 that demand had become the
                partition of the subcontinent.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.08}>
              <div className="grid gap-4 sm:grid-cols-3">
                {MOVEMENT_FACTS.map((fact) => (
                  <div key={fact.value} className="border-t border-gold/30 pt-4">
                    <p className="font-display text-3xl text-gold">{fact.value}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ivory/65">{fact.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="movement-chapters-title"
        className="section-light bg-ivory py-[var(--section-y)] text-charcoal"
      >
        <Container size="wide">
          <AnimatedSection className="max-w-3xl">
            <p className="flex items-center gap-3 text-kicker font-medium text-gold-muted uppercase">
              <span aria-hidden className="h-px w-8 bg-gold-muted/60" />
              Six Chapters
            </p>
            <h2 id="movement-chapters-title" className="mt-5 font-display text-h2 text-charcoal">
              The argument, the organisation, the vote.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-[1.85] text-charcoal/70">
              The movement advanced through a series of constitutional proposals and political
              contests. Each chapter below follows one stage of that campaign and links to the
              records behind it.
            </p>
          </AnimatedSection>

          <div className="mt-14 space-y-16 md:space-y-24">
            {MOVEMENT_CHAPTERS.map((chapter, index) => (
              <AnimatedSection key={chapter.id} id={chapter.id}>
                <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div
                    className={cn(
                      "lg:col-span-5",
                      index % 2 === 0 ? "lg:col-start-1" : "lg:col-start-8",
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-kicker font-medium text-gold-muted uppercase">
                      <span>Chapter {chapter.number}</span>
                      <span aria-hidden className="h-px w-7 bg-gold-muted/45" />
                      <span className="text-charcoal/60">{chapter.period}</span>
                    </div>
                    <h3 className="mt-4 font-display text-h3 text-charcoal">{chapter.title}</h3>
                    <p className="mt-4 text-[0.975rem] leading-[1.9] text-charcoal/75">
                      {chapter.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-l border-gold-muted/40 pl-4">
                      {chapter.keyPoints.map((point) => (
                        <li
                          key={point}
                          className="text-xs leading-relaxed text-charcoal/70 before:mr-2 before:text-gold-muted before:content-['—']"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 border-t border-charcoal/10 pt-5">
                      <SourceLinks ids={chapter.sourceIds} tone="light" />
                    </div>
                  </div>

                  <div
                    className={cn(
                      "lg:col-span-6",
                      index % 2 === 0 ? "lg:col-start-7" : "lg:col-start-1 lg:row-start-1",
                    )}
                  >
                    {chapter.image ? (
                      <figure>
                        <div className="border border-charcoal/10 bg-white/65 p-2 shadow-soft">
                          <ImageWithCredit
                            src={chapter.image.src}
                            alt={chapter.image.alt}
                            width={chapter.image.width}
                            height={chapter.image.height}
                            sizes="(min-width: 1024px) 48vw, 92vw"
                            className="aspect-[4/3] w-full object-cover saturate-[0.84]"
                            containerClassName="[&_figcaption]:px-1 [&_figcaption]:text-charcoal/60"
                            caption={chapter.imageCredit?.sourceTitle}
                            credit={
                              chapter.imageCredit
                                ? `${chapter.imageCredit.license} · ${chapter.imageCredit.institution}`
                                : undefined
                            }
                            creditUrl={chapter.imageCredit?.sourceUrl}
                          />
                        </div>
                      </figure>
                    ) : (
                      <div className="flex min-h-[16rem] items-center justify-center border border-charcoal/10 bg-[linear-gradient(135deg,rgba(1,65,28,0.06),transparent_60%)] p-8">
                        <div className="max-w-xs text-center">
                          <p className="font-display text-4xl text-gold-muted/50">
                            {chapter.number}
                          </p>
                          <p className="mt-3 text-xs tracking-[0.16em] text-charcoal/50 uppercase">
                            {chapter.period}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-20 border border-charcoal/10 bg-white/55 p-7 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
              <div>
                <p className="text-kicker font-medium text-gold-muted uppercase">
                  The Lahore Demand
                </p>
                <p className="mt-3 font-display text-3xl leading-tight text-charcoal">
                  Independent states in the Muslim-majority regions.
                </p>
              </div>
              <div>
                <p className="text-sm leading-[1.9] text-charcoal/75">
                  The Lahore Resolution of March 1940 called for independent states in the
                  Muslim-majority regions of north-western and eastern India. It gave the League a
                  public objective that could be debated, opposed, and eventually negotiated at the
                  highest level of imperial politics.
                </p>
                <div className="mt-5 flex flex-wrap gap-5">
                  <Link
                    href="/timeline#1940-lahore-resolution"
                    className="group inline-flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.16em] text-pakistan-green uppercase transition-colors hover:text-gold-muted"
                  >
                    See the 1940 milestone
                    <ArrowRight
                      aria-hidden
                      className="size-3.5 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </Link>
                  <Link
                    href="/sources"
                    className="inline-flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.16em] text-pakistan-green uppercase underline underline-offset-4 transition-colors hover:text-gold-muted"
                  >
                    Review sources
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      <PageCTA
        eyebrow="After the Movement"
        title="Independence was the beginning of another struggle."
        description="The speeches page preserves the words of the first Constituent Assembly, while the legacy page follows Jinnah's final year and the memory of the new state."
        links={[
          { href: "/speeches", label: "Read the speeches", primary: true },
          { href: "/legacy", label: "Explore the legacy" },
        ]}
      />
    </>
  );
}
