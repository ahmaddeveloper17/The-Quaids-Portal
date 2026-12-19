import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { ParallaxImage } from "@/components/animation/ParallaxImage";
import { RevealText } from "@/components/animation/RevealText";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { SectionKicker } from "@/components/shared/SectionKicker";
import { MUSEUM_ARTIFACTS } from "@/content/museum";
import { cn } from "@/lib/utils";

const ITEM_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "md:col-span-2 lg:col-span-12",
] as const;

const IMAGE_ASPECTS = [
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[21rem]",
] as const;

const IMAGE_STYLES = [
  "object-cover saturate-[0.84]",
  "object-contain saturate-[0.85]",
  "object-contain saturate-[0.84]",
  "object-cover saturate-[0.84]",
  "object-cover object-[50%_32%] saturate-[0.84]",
] as const;

export function MuseumPreview() {
  return (
    <section
      id="museum-preview"
      aria-labelledby="museum-preview-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-deep-green py-[var(--section-y)] text-ivory"
    >
      <Container size="wide">
        <AnimatedSection className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionKicker>Digital Museum · From the Collection</SectionKicker>
            <h2 id="museum-preview-title" className="mt-5 font-display text-h2 text-ivory">
              <RevealText text="Fragments of a nation's memory." />
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/75">
              Photographs, newspapers, and maps from the age of the Pakistan Movement — each one
              catalogued with its holding institution, date, and licence.
            </p>
          </div>
          <Link
            href="/museum"
            className="group inline-flex shrink-0 items-center gap-3 self-start text-xs font-medium tracking-[0.16em] text-gold uppercase transition-colors hover:text-gold-light lg:self-auto lg:pb-1"
          >
            Enter the digital museum
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </AnimatedSection>

        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-12">
          {MUSEUM_ARTIFACTS.map((artifact, index) => {
            const span = ITEM_SPANS[index] ?? "lg:col-span-6";
            const aspect = IMAGE_ASPECTS[index] ?? "aspect-[4/3]";
            const imageStyle = IMAGE_STYLES[index] ?? "object-cover";
            const isWide = index === MUSEUM_ARTIFACTS.length - 1;
            const isPaperMat = index === 1 || index === 2;
            const sizes = isWide
              ? "(min-width: 1024px) 64vw, 94vw"
              : isPaperMat
                ? "(min-width: 1024px) 40vw, (min-width: 768px) 46vw, 94vw"
                : "(min-width: 1024px) 56vw, (min-width: 768px) 46vw, 94vw";

            return (
              <AnimatedSection
                key={artifact.id}
                delay={(index % 2) * 0.08}
                className={cn("h-full", span)}
              >
                <article
                  id={artifact.slug}
                  className={cn(
                    "group flex h-full flex-col",
                    isWide && "lg:grid lg:grid-cols-[1.4fr_0.6fr] lg:gap-8",
                  )}
                >
                  <div
                    className={cn(
                      "relative",
                      isPaperMat
                        ? "border border-charcoal/10 bg-[#e7dfcf] p-4 sm:p-6"
                        : "border border-gold/15 bg-[#0a1f18] p-2",
                      isWide && "h-full",
                    )}
                  >
                    <ParallaxImage
                      src={artifact.image.src}
                      alt={artifact.image.alt}
                      sizes={sizes}
                      strength={isWide ? 3 : 4}
                      className={cn(aspect, isPaperMat && "border border-charcoal/10")}
                      imageClassName={cn(
                        "transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.03]",
                        imageStyle,
                      )}
                    />
                  </div>

                  <div
                    className={cn(
                      "flex flex-1 flex-col pt-5",
                      isWide && "lg:justify-center lg:py-2 lg:pt-2",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[0.6875rem] font-medium tracking-[0.16em] uppercase">
                      <span className="text-gold">
                        Cat. {String(index + 1).padStart(2, "0")} · {artifact.category}
                      </span>
                      <span className="text-ivory/70">{artifact.dateLabel}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl leading-snug text-ivory md:text-2xl">
                      {artifact.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-ivory/75">
                      {artifact.description}
                    </p>

                    <div className="mt-auto flex flex-col gap-4 pt-6">
                      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-gold/10 pt-4">
                        <a
                          href={artifact.credit.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-w-0 text-[0.6875rem] leading-relaxed tracking-[0.08em] text-ivory/65 uppercase underline underline-offset-4 transition-colors hover:text-gold"
                        >
                          {artifact.credit.license} · {artifact.credit.institution}
                        </a>
                        <Link
                          href={`/museum#${artifact.slug}`}
                          className="group/link inline-flex shrink-0 items-center gap-1.5 text-[0.6875rem] font-medium tracking-[0.16em] text-gold uppercase transition-colors hover:text-gold-light"
                        >
                          View artifact
                          <ArrowUpRight
                            aria-hidden
                            className="size-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            strokeWidth={1.75}
                          />
                        </Link>
                      </div>
                      <SourceLinks ids={artifact.sourceIds} />
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection
          delay={0.1}
          className="mt-14 flex flex-col gap-3 border-t border-gold/15 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-2xl text-xs leading-relaxed text-ivory/65">
            This preview shows five objects from the museum collection. The full digital museum adds
            detailed catalogue notes, provenance, and source links for each item.
          </p>
          <Link
            href="/sources"
            className="shrink-0 text-[0.6875rem] font-medium tracking-[0.14em] text-ivory/70 uppercase underline underline-offset-4 transition-colors hover:text-gold"
          >
            Review image credits
          </Link>
        </AnimatedSection>
      </Container>
    </section>
  );
}
