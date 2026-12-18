import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { ParallaxImage } from "@/components/animation/ParallaxImage";
import { RevealText } from "@/components/animation/RevealText";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { SectionKicker } from "@/components/shared/SectionKicker";
import { HOME_INTRODUCTION } from "@/content/biography";

export function IntroductionSection() {
  const { eyebrow, title, paragraphs, birthNote, sourceIds, portrait, portraitCredit, signature } =
    HOME_INTRODUCTION;

  return (
    <section
      id="introduction"
      aria-labelledby="introduction-title"
      className="section-light relative isolate scroll-mt-24 overflow-hidden bg-ivory py-[var(--section-y)] text-charcoal"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_20%,_rgba(198,161,91,0.12),_transparent_50%),radial-gradient(ellipse_at_88%_85%,_rgba(1,65,28,0.07),_transparent_52%)]"
      />
      <Container size="wide">
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
          <AnimatedSection>
            <div className="relative mx-auto w-full max-w-[26rem] lg:mx-0">
              <figure className="relative">
                <div className="relative">
                  <div
                    aria-hidden
                    className="absolute -top-4 -left-4 h-full w-full rounded-card border border-gold/50"
                  />
                  <div className="relative overflow-hidden rounded-card shadow-soft">
                    <ParallaxImage
                      src={portrait.src}
                      alt={portrait.alt}
                      sizes="(min-width: 1024px) 26rem, 86vw"
                      strength={3.5}
                      className="aspect-[4/5] rounded-card"
                      imageClassName="object-[50%_22%]"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-card ring-1 ring-deep-green/10 ring-inset"
                    />
                  </div>
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 text-[0.6875rem] leading-relaxed text-charcoal/60">
                  <span>Muhammad Ali Jinnah, from an official Government of Pakistan album.</span>
                  <a
                    href={portraitCredit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start tracking-[0.12em] uppercase underline underline-offset-4 transition-colors hover:text-pakistan-green"
                  >
                    {portraitCredit.license} · Wikimedia Commons
                  </a>
                </figcaption>
              </figure>

              <div className="mt-8 flex items-end justify-between gap-6 border-t border-charcoal/10 pt-6">
                <div>
                  <p className="text-[0.625rem] font-medium tracking-[0.22em] text-charcoal/55 uppercase">
                    Signature
                  </p>
                  <Image
                    src={signature.src}
                    alt={signature.alt}
                    width={signature.width}
                    height={signature.height}
                    className="mt-2 h-14 w-auto opacity-75"
                  />
                </div>
                <span aria-hidden className="mb-1 size-2 rotate-45 bg-gold" />
              </div>
            </div>
          </AnimatedSection>

          <div>
            <AnimatedSection>
              <SectionKicker theme="onLight">I · {eyebrow}</SectionKicker>
              <h2
                id="introduction-title"
                className="mt-5 max-w-2xl font-display text-h2 text-charcoal"
              >
                <RevealText text={title} />
              </h2>
              <div className="mt-2 flex items-center gap-3">
                <span aria-hidden className="h-px w-14 bg-gold/70" />
                <span aria-hidden className="size-1.5 rotate-45 bg-gold" />
              </div>
            </AnimatedSection>

            <div className="mt-8 max-w-2xl space-y-5 text-base leading-[1.85] text-charcoal/75 md:text-[1.0625rem]">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <AnimatedSection delay={0.1}>
              <div className="mt-8 max-w-2xl border-l-2 border-gold/70 bg-charcoal/[0.035] px-5 py-4">
                <p className="text-[0.625rem] font-medium tracking-[0.22em] text-gold-muted uppercase">
                  On his birth date
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{birthNote}</p>
              </div>
            </AnimatedSection>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <SourceLinks ids={sourceIds} tone="light" />
              <Link
                href="/biography"
                className="group inline-flex shrink-0 items-center gap-2.5 text-xs font-medium tracking-[0.18em] text-pakistan-green uppercase transition-colors hover:text-gold-muted"
              >
                Read the full biography
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
