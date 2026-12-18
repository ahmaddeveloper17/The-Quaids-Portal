import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { ParallaxImage } from "@/components/animation/ParallaxImage";
import { RevealText } from "@/components/animation/RevealText";
import { ButtonLink } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { IMAGE_CREDITS } from "@/content/image-credits";
import { ANNIVERSARY_SHORT, SITE_TAGLINE } from "@/lib/constants";

export function FinalTribute() {
  const credit = IMAGE_CREDITS.mazarNight;

  return (
    <section
      id="final-tribute"
      aria-labelledby="final-tribute-title"
      className="relative isolate flex min-h-[82svh] scroll-mt-24 flex-col justify-center overflow-hidden bg-deep-green py-28 text-ivory md:py-36"
    >
      <div aria-hidden className="absolute inset-0 -z-20">
        <ParallaxImage
          src="/images/locations/mazar-e-quaid-night.webp"
          alt="Mazar-e-Quaid, the mausoleum of Muhammad Ali Jinnah in Karachi, illuminated at night."
          sizes="100vw"
          strength={5}
          className="h-full w-full"
          imageClassName="object-cover object-[50%_48%] saturate-[0.75]"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,_rgba(6,26,19,0.82)_0%,_rgba(6,26,19,0.44)_42%,_rgba(6,26,19,0.7)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_transparent_25%,_rgba(6,26,19,0.56)_100%)]"
      />

      <Container size="content" className="relative z-10 text-center">
        <AnimatedSection>
          <p className="flex items-center justify-center gap-2 text-[0.625rem] font-medium tracking-[0.16em] text-gold uppercase sm:gap-3 sm:text-kicker sm:tracking-[0.28em]">
            <span aria-hidden className="hidden h-px w-8 bg-gold/60 sm:block" />
            In Memoriam · 11 September 1948
            <span aria-hidden className="hidden h-px w-8 bg-gold/60 sm:block" />
          </p>

          <h2
            id="final-tribute-title"
            className="mx-auto mt-6 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.02] tracking-[-0.02em] text-ivory"
          >
            <RevealText text="A legacy that lives on." />
          </h2>

          <div aria-hidden className="mx-auto mt-8 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-gold/50" />
            <span className="size-1.5 rotate-45 bg-gold" />
            <span className="h-px w-14 bg-gold/50" />
          </div>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-[1.85] text-ivory/80 md:text-[1.0625rem]">
            Muhammad Ali Jinnah died in Karachi on 11 September 1948, a little more than a year
            after Pakistan&apos;s independence. His mausoleum, Mazar-e-Quaid, stands in the city as
            a place of national remembrance — and the principles he urged upon the new state
            continue to be debated, tested, and pursued.
          </p>

          <p className="mt-6 font-display text-xl text-gold/90 italic md:text-2xl">
            {SITE_TAGLINE}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="/legacy" size="lg" className="w-full sm:w-auto">
              Explore His Legacy
              <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
            </ButtonLink>
            <Link
              href="/sources"
              className="inline-flex h-12 w-full items-center justify-center gap-2 border border-ivory/25 px-7 text-xs font-medium tracking-[0.18em] text-ivory/80 uppercase transition-colors hover:border-gold hover:text-gold sm:w-auto"
            >
              Sources &amp; Research Notes
              <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </AnimatedSection>
      </Container>

      <div className="relative z-10 mt-16 border-t border-ivory/10 pt-4">
        <Container
          size="wide"
          className="flex flex-col items-center justify-between gap-2 text-[0.6875rem] leading-relaxed tracking-[0.04em] text-ivory/60 sm:flex-row"
        >
          <span>
            {ANNIVERSARY_SHORT} · An independent educational tribute to Muhammad Ali Jinnah.
          </span>
          <span className="text-center sm:text-right">
            Photograph:{" "}
            <a
              href={credit.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-gold"
            >
              {credit.author} · {credit.institution}
            </a>{" "}
            ·{" "}
            <a
              href={credit.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-gold"
            >
              {credit.license}
            </a>{" "}
            · resized and converted to WebP.
          </span>
        </Container>
      </div>
    </section>
  );
}
