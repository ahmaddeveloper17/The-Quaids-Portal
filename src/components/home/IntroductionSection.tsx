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
      <Container size="wide">
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
          <AnimatedSection>
            <div className="relative mx-auto w-full max-w-[26rem] lg:mx-0">
              <figure className="relative">
                <div className="relative overflow-hidden rounded-card border border-charcoal/10 bg-white/45 p-2 shadow-soft">
                  <ParallaxImage
                    src={portrait.src}
                    alt={portrait.alt}
                    sizes="(min-width: 1024px) 26rem, 86vw"
                    strength={3.5}
                    className="aspect-[4/5] rounded-[0.1875rem]"
                    imageClassName="object-[50%_22%]"
                    picture={{
                      base: "/images/optimized/introduction-portrait",
                      widths: [480, 640, 768, 900],
                      fallbackWidth: 640,
                      width: 900,
                      height: 1138,
                    }}
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 text-[0.6875rem] leading-relaxed text-charcoal/65">
                  <span>Muhammad Ali Jinnah, from an official Government of Pakistan album.</span>
                  <a
                    href={portraitCredit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start tracking-[0.1em] uppercase underline underline-offset-4 transition-colors hover:text-pakistan-green"
                  >
                    {portraitCredit.license} · Wikimedia Commons
                  </a>
                </figcaption>
              </figure>

              <div className="mt-8 flex items-end justify-between gap-6 border-t border-charcoal/10 pt-6">
                <div>
                  <p className="text-kicker font-medium text-gold-muted uppercase">Signature</p>
                  <Image
                    src={signature.src}
                    alt={signature.alt}
                    width={signature.width}
                    height={signature.height}
                    className="mt-2 h-14 w-auto opacity-80"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>

          <div>
            <AnimatedSection>
              <SectionKicker theme="onLight">{eyebrow}</SectionKicker>
              <h2
                id="introduction-title"
                className="mt-5 max-w-2xl font-display text-h2 text-charcoal"
              >
                <RevealText text={title} />
              </h2>
            </AnimatedSection>

            <div className="mt-7 max-w-2xl space-y-5 text-[1.0625rem] leading-[1.85] text-charcoal/80">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <AnimatedSection delay={0.1}>
              <div className="mt-8 max-w-2xl border-l border-gold-muted/60 pl-5">
                <p className="text-kicker font-medium text-gold-muted uppercase">
                  On his birth date
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{birthNote}</p>
              </div>
            </AnimatedSection>

            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <SourceLinks ids={sourceIds} tone="light" />
              <Link
                href="/biography"
                className="group inline-flex shrink-0 items-center gap-2.5 text-xs font-medium tracking-[0.16em] text-pakistan-green uppercase transition-colors hover:text-gold-muted"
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
