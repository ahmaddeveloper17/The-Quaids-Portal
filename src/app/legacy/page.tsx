import Image from "next/image";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { ImageWithCredit } from "@/components/shared/ImageWithCredit";
import { PageCTA } from "@/components/shared/PageCTA";
import { PageHeader } from "@/components/shared/PageHeader";
import { IMAGE_CREDITS } from "@/content/image-credits";
import { LEGACY_CHAPTERS } from "@/content/legacy";
import { ANNIVERSARY_LABEL, SITE_TAGLINE } from "@/lib/constants";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = getPageMetadata("legacy");

export default function LegacyPage() {
  const mausoleum = IMAGE_CREDITS.mazarNight;

  return (
    <>
      <PageHeader
        eyebrow="Enduring Influence"
        title="Legacy"
        description={PAGE_METADATA.legacy.description}
        index="VIII"
      />

      <section className="relative isolate overflow-hidden bg-deep-green text-ivory">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/locations/mazar-e-quaid-night.webp"
            alt="Mazar-e-Quaid, the mausoleum of Muhammad Ali Jinnah in Karachi, illuminated at night."
            width={1920}
            height={1277}
            priority
            sizes="100vw"
            className="h-[54svh] w-full object-cover object-[50%_48%] saturate-[0.72]"
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,_rgba(6,26,19,0.78)_0%,_rgba(6,26,19,0.38)_42%,_rgba(6,26,19,0.92)_100%)]"
        />
        <Container size="wide" className="flex min-h-[54svh] flex-col justify-end pt-28 pb-12">
          <AnimatedSection className="max-w-3xl">
            <p className="flex items-center gap-3 text-kicker font-medium text-gold uppercase">
              <span aria-hidden className="h-px w-8 bg-gold/60" />
              {ANNIVERSARY_LABEL}
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[1.05] text-ivory">
              <RevealText text="A legacy that lives on." />
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-[1.9] text-ivory/80">
              Muhammad Ali Jinnah died in Karachi on 11 September 1948, a little more than a year
              after Pakistan&apos;s independence. His mausoleum, Mazar-e-Quaid, stands in the city
              as a place of national remembrance, and the principles he urged upon the new state
              continue to be debated, tested, and pursued.
            </p>
            <p className="mt-6 font-display text-xl text-gold italic md:text-2xl">{SITE_TAGLINE}</p>
          </AnimatedSection>
        </Container>
        <div className="relative z-10 border-t border-ivory/10 bg-deep-green/70 py-3 backdrop-blur-sm">
          <Container size="wide">
            <p className="text-[0.625rem] leading-relaxed tracking-[0.06em] text-ivory/60">
              Photograph:{" "}
              <a
                href={mausoleum.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-colors hover:text-gold"
              >
                {mausoleum.author} · {mausoleum.institution}
              </a>{" "}
              · {mausoleum.license}
            </p>
          </Container>
        </div>
      </section>

      <section
        aria-labelledby="legacy-chapters-title"
        className="section-light bg-ivory py-[var(--section-y)] text-charcoal"
      >
        <Container size="wide">
          <AnimatedSection className="max-w-3xl">
            <p className="flex items-center gap-3 text-kicker font-medium text-gold-muted uppercase">
              <span aria-hidden className="h-px w-8 bg-gold-muted/60" />
              Five Perspectives
            </p>
            <h2 id="legacy-chapters-title" className="mt-5 font-display text-h2 text-charcoal">
              The final year and the long aftermath.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-[1.85] text-charcoal/70">
              Legacy is both a historical record and a continuing argument. These sections follow
              Jinnah&apos;s last months, the constitutional inheritance he left, the state that
              emerged from partition, and the ways his memory is kept today.
            </p>
          </AnimatedSection>

          <div className="mt-14 space-y-16 md:space-y-24">
            {LEGACY_CHAPTERS.map((chapter, index) => (
              <AnimatedSection key={chapter.id} id={chapter.id}>
                <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div
                    className={cn(
                      "lg:col-span-5",
                      index % 2 === 0 ? "lg:col-start-1" : "lg:col-start-8",
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-kicker font-medium text-gold-muted uppercase">
                      <span>{chapter.number}</span>
                      <span aria-hidden className="h-px w-7 bg-gold-muted/45" />
                      <span className="text-charcoal/60">{chapter.period}</span>
                    </div>
                    <h3 className="mt-4 font-display text-h3 text-charcoal">{chapter.title}</h3>
                    <p className="mt-4 text-[0.975rem] leading-[1.9] text-charcoal/75">
                      {chapter.summary}
                    </p>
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
                    <div className="border border-charcoal/10 bg-white/65 p-2 shadow-soft">
                      <ImageWithCredit
                        src={chapter.image.src}
                        alt={chapter.image.alt}
                        width={chapter.image.width}
                        height={chapter.image.height}
                        sizes="(min-width: 1024px) 48vw, 92vw"
                        className={cn(
                          "w-full object-cover saturate-[0.84]",
                          index === 0 || index === 4 ? "aspect-[4/5]" : "aspect-[4/3]",
                        )}
                        containerClassName="[&_figcaption]:px-1 [&_figcaption]:text-charcoal/60"
                        caption={chapter.imageCredit.sourceTitle}
                        credit={`${chapter.imageCredit.license} · ${chapter.imageCredit.institution}`}
                        creditUrl={chapter.imageCredit.sourceUrl}
                      />
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-20 border border-charcoal/10 bg-deep-green p-7 text-ivory md:p-12">
            <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
              <div>
                <p className="text-kicker font-medium text-gold uppercase">1876–2026</p>
                <p className="mt-3 font-display text-4xl leading-tight text-ivory">150 years.</p>
              </div>
              <p className="max-w-2xl text-sm leading-[1.9] text-ivory/75">
                The 150th anniversary of Jinnah&apos;s birth is an occasion to return to the record
                rather than to simplify it. His life belongs to the history of the subcontinent, and
                his arguments about citizenship, law, and the welfare of ordinary people remain part
                of the public conversation about Pakistan.
              </p>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      <PageCTA
        eyebrow="Return to the Record"
        title="The legacy is inseparable from the evidence."
        description="The sources page lists the institutions, documents, and image credits behind every section of this tribute."
        links={[
          { href: "/sources", label: "Review the sources", primary: true },
          { href: "/biography", label: "Read the biography" },
        ]}
      />
    </>
  );
}
