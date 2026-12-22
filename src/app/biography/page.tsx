import Image from "next/image";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { ImageWithCredit } from "@/components/shared/ImageWithCredit";
import { PageCTA } from "@/components/shared/PageCTA";
import { PageHeader } from "@/components/shared/PageHeader";
import { HOME_INTRODUCTION, JOURNEY_CHAPTERS } from "@/content/biography";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = getPageMetadata("biography");

const LIFE_FACTS = [
  { label: "Born", value: "Karachi, 1876" },
  { label: "Called to the bar", value: "Lincoln's Inn, 1895" },
  { label: "Joined Muslim League", value: "1913" },
  { label: "First Governor-General", value: "15 August 1947" },
  { label: "Died", value: "Karachi, 11 September 1948" },
] as const;

export default function BiographyPage() {
  const portrait = HOME_INTRODUCTION.portrait;
  const credit = HOME_INTRODUCTION.portraitCredit;

  return (
    <>
      <PageHeader
        eyebrow="The Life"
        title="Biography"
        description={PAGE_METADATA.biography.description}
        index="I"
      />

      <section className="relative isolate overflow-hidden bg-deep-green py-20 text-ivory md:py-28">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <AnimatedSection>
              <div className="relative border border-gold/20 bg-[#0a1f18] p-2 shadow-deep">
                <ImageWithCredit
                  src={portrait.src}
                  alt={portrait.alt}
                  width={portrait.width}
                  height={portrait.height}
                  priority
                  sizes="(min-width: 1024px) 36vw, 92vw"
                  className="aspect-[4/5] w-full object-cover object-[50%_20%] saturate-[0.82]"
                  containerClassName="[&_figcaption]:px-1 [&_figcaption]:text-ivory/65"
                  caption={credit.sourceTitle}
                  credit={`${credit.license} · ${credit.institution}`}
                  creditUrl={credit.sourceUrl}
                />
              </div>
              <div className="mt-5 flex items-center justify-between gap-6 border-t border-gold/15 pt-5">
                <Image
                  src={HOME_INTRODUCTION.signature.src}
                  alt={HOME_INTRODUCTION.signature.alt}
                  width={HOME_INTRODUCTION.signature.width}
                  height={HOME_INTRODUCTION.signature.height}
                  className="h-10 w-auto opacity-75"
                />
                <p className="text-[0.625rem] tracking-[0.14em] text-ivory/50 uppercase">
                  Signature · public domain
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08}>
              <p className="flex items-center gap-3 text-kicker font-medium text-gold uppercase">
                <span aria-hidden className="h-px w-8 bg-gold/60" />
                {HOME_INTRODUCTION.eyebrow}
              </p>
              <h2 className="mt-5 max-w-2xl font-display text-h2 text-ivory">
                <RevealText text={HOME_INTRODUCTION.title} />
              </h2>

              <div className="mt-6 max-w-2xl space-y-5 text-base leading-[1.9] text-ivory/75">
                {HOME_INTRODUCTION.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <p className="mt-6 max-w-2xl border-l border-gold/40 pl-4 text-xs leading-relaxed text-ivory/65">
                {HOME_INTRODUCTION.birthNote}
              </p>

              <dl className="mt-9 grid gap-x-6 gap-y-5 border-t border-gold/15 pt-6 sm:grid-cols-2">
                {LIFE_FACTS.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[0.625rem] font-medium tracking-[0.16em] text-gold/80 uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-display text-lg text-ivory">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <SourceLinks ids={HOME_INTRODUCTION.sourceIds} className="mt-7" />
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="biography-chapters-title"
        className="section-light bg-ivory py-[var(--section-y)] text-charcoal"
      >
        <Container size="wide">
          <AnimatedSection className="max-w-3xl">
            <p className="flex items-center gap-3 text-kicker font-medium text-gold-muted uppercase">
              <span aria-hidden className="h-px w-8 bg-gold-muted/60" />
              Five Chapters
            </p>
            <h2 id="biography-chapters-title" className="mt-5 font-display text-h2 text-charcoal">
              A life in five turning points.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-[1.85] text-charcoal/70">
              From a Karachi childhood to the first months of Pakistan, these chapters trace the
              public life of Muhammad Ali Jinnah through the record left by his contemporaries,
              institutions, and biographers.
            </p>
          </AnimatedSection>

          <div className="mt-14 space-y-16 md:space-y-24">
            {JOURNEY_CHAPTERS.map((chapter, index) => (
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

                    {"note" in chapter && chapter.note ? (
                      <p className="mt-4 border-l border-gold-muted/50 pl-4 text-xs leading-relaxed text-charcoal/65">
                        {chapter.note}
                      </p>
                    ) : null}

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
                    <figure>
                      <div className="border border-charcoal/10 bg-white/65 p-2 shadow-soft">
                        <Image
                          src={chapter.image.src}
                          alt={chapter.image.alt}
                          width={chapter.image.width}
                          height={chapter.image.height}
                          sizes="(min-width: 1024px) 48vw, 92vw"
                          className={cn(
                            "w-full object-cover saturate-[0.84]",
                            index === 1 || index === 4 ? "aspect-[4/5]" : "aspect-[4/3]",
                          )}
                        />
                      </div>
                      <figcaption className="mt-3 flex flex-col gap-1 text-[0.6875rem] leading-relaxed text-charcoal/60 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-5">
                        <span className="min-w-0">{chapter.imageCredit.sourceTitle}</span>
                        <a
                          href={chapter.imageCredit.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-w-0 tracking-[0.1em] uppercase underline underline-offset-4 transition-colors hover:text-gold-muted sm:text-right"
                        >
                          {chapter.imageCredit.license} · {chapter.imageCredit.institution}
                        </a>
                      </figcaption>
                    </figure>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      <PageCTA
        eyebrow="Continue the Record"
        title="Follow the chronology beyond the five chapters."
        description="The timeline expands each turning point into a dated milestone, while the Pakistan Movement page follows the political campaign that made independence possible."
        links={[
          { href: "/timeline", label: "Open the timeline", primary: true },
          { href: "/pakistan-movement", label: "The Pakistan Movement" },
        ]}
      />
    </>
  );
}
