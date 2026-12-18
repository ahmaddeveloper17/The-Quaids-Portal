"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";

import { RevealText } from "@/components/animation/RevealText";
import { ButtonLink } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { IMAGE_CREDITS } from "@/content/image-credits";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSceneTier } from "@/hooks/useSceneTier";
import { ANNIVERSARY_SHORT, SITE_TAGLINE } from "@/lib/constants";

const HeroScene = dynamic(
  () => import("@/components/3d/HeroScene").then((module) => module.HeroScene),
  { ssr: false },
);

const DUST = [
  { top: "17%", right: "24%", size: 5, delay: "0s", duration: "15s" },
  { top: "26%", right: "14%", size: 3, delay: "-4s", duration: "13s" },
  { top: "35%", right: "30%", size: 4, delay: "-8s", duration: "18s" },
  { top: "46%", right: "19%", size: 3, delay: "-2s", duration: "14s" },
  { top: "22%", right: "39%", size: 2, delay: "-6s", duration: "17s" },
  { top: "54%", right: "35%", size: 2, delay: "-10s", duration: "16s" },
] as const;

function StaticHeroBackdrop() {
  return (
    <div aria-hidden data-hero-backdrop="static" className="absolute inset-0 overflow-hidden">
      <div className="absolute top-[-8%] right-[-22%] size-[34rem] rounded-full bg-[radial-gradient(circle,_rgba(198,161,91,0.16)_0%,_transparent_64%)] sm:right-[-10%]" />

      <div className="absolute top-[7%] right-[2%] h-[54vh] w-[80vw] max-w-[27rem] rounded-t-full border border-gold/25 bg-[linear-gradient(180deg,_rgba(198,161,91,0.07)_0%,_transparent_62%)] sm:right-[6%]" />
      <div className="absolute top-[14%] right-[10%] h-[42vh] w-[61vw] max-w-[20.5rem] rounded-t-full border border-gold/15 sm:right-[13%]" />
      <div className="absolute top-[22%] right-[18%] h-[28vh] w-[42vw] max-w-[14rem] rounded-t-full border border-gold/[0.08] sm:right-[20%]" />

      <div className="absolute top-[57%] right-0 left-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="absolute top-[57%] right-[22%] size-1.5 rotate-45 bg-gold/70" />

      {DUST.map((dot, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-gold/60 shadow-[0_0_12px_rgba(198,161,91,0.55)] motion-safe:animate-hero-drift"
          style={
            {
              top: dot.top,
              right: dot.right,
              width: dot.size,
              height: dot.size,
              animationDelay: dot.delay,
              animationDuration: dot.duration,
            } satisfies CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const tier = useSceneTier();
  const showScene = !reducedMotion && tier !== "low";
  const portraitCredit = IMAGE_CREDITS.jinnah1945;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-emerald text-ivory"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_18%_12%,_rgba(1,65,28,0.55),_transparent_55%),radial-gradient(ellipse_at_82%_18%,_rgba(198,161,91,0.16),_transparent_48%),linear-gradient(180deg,_#061a13_0%,_#09251b_58%,_#061a13_100%)]"
      />
      <div
        aria-hidden
        className="bg-editorial-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_76%)] opacity-60"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_center,_transparent_38%,_rgba(6,26,19,0.7)_100%)]"
      />

      <div
        data-hero-media={showScene ? "webgl" : "static"}
        className="absolute inset-x-0 top-0 -z-10 h-svh overflow-hidden"
      >
        {showScene ? <HeroScene quality={tier} /> : <StaticHeroBackdrop />}
      </div>

      <Container
        size="wide"
        className="relative z-10 grid flex-1 items-start gap-14 pt-32 pb-20 md:pt-40 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:pb-28"
      >
        <div className="max-w-2xl">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-kicker font-medium text-gold uppercase">
            <span aria-hidden className="h-px w-8 bg-gold/60" />
            {ANNIVERSARY_SHORT}
            <span aria-hidden className="size-1 rotate-45 bg-gold/70" />
            150 Years of Legacy
          </p>

          <h1
            id="hero-title"
            className="mt-8 font-display text-[clamp(3rem,7.4vw,6.5rem)] leading-[0.9] tracking-[-0.025em]"
          >
            <span className="block text-ivory">
              <RevealText text="Muhammad Ali" />
            </span>{" "}
            <span className="mt-2 block text-gold italic">
              <RevealText text="Jinnah" delay={0.18} />
            </span>
          </h1>

          <p className="mt-6 text-kicker font-medium tracking-[0.24em] text-ivory/65 uppercase">
            Quaid-e-Azam · Founder of Pakistan · 1876–1948
          </p>

          <p className="mt-7 font-display text-xl text-ivory/85 italic md:text-2xl">
            {SITE_TAGLINE}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75">
            The story of a lawyer, statesman, and the vision that gave birth to a nation — told
            through verified history, archival photographs, and immersive digital experiences.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <ButtonLink href="/biography" size="lg" className="w-full sm:w-auto">
              Explore His Journey
              <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
            </ButtonLink>
            <ButtonLink href="/timeline" variant="secondary" size="lg" className="w-full sm:w-auto">
              View the Timeline
            </ButtonLink>
          </div>

          <p className="mt-10 flex items-center gap-4 text-[0.6875rem] tracking-[0.22em] text-ivory/55 uppercase">
            <span aria-hidden className="h-px w-10 bg-gold/40" />
            Karachi, 1876 — the journey begins
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[23rem] lg:mx-0 lg:ml-auto lg:max-w-[24rem] lg:pt-24">
          <div
            aria-hidden
            className="absolute -inset-5 rounded-t-full border border-gold/15 lg:-inset-7"
          />
          <div
            aria-hidden
            className="absolute -inset-10 hidden rounded-t-full border border-gold/[0.07] lg:block"
          />

          <figure className="relative">
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[1.25rem] border border-gold/30 bg-deep-green/50 p-2 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[1rem]">
                <Image
                  src="/images/portraits/jinnah-1945.webp"
                  alt="Muhammad Ali Jinnah, photographed in 1945, wearing a dark suit and tie."
                  fill
                  priority
                  sizes="(min-width: 1024px) 24rem, 82vw"
                  className="object-cover object-[50%_16%] saturate-[0.85]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-deep-green/85 via-deep-green/5 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-[0.625rem] tracking-[0.22em] text-ivory/70 uppercase">
                      Karachi · c. 1945
                    </p>
                    <p className="mt-1 font-display text-lg text-ivory">The Quaid-e-Azam</p>
                  </div>
                  <span aria-hidden className="mb-1 size-2 rotate-45 bg-gold/80" />
                </div>
              </div>
            </div>
            <figcaption className="mt-4 flex flex-col gap-1 px-2 text-[0.625rem] leading-relaxed text-ivory/55">
              <span>Muhammad Ali Jinnah, 1945.</span>
              <a
                href={portraitCredit.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start tracking-[0.14em] uppercase underline underline-offset-4 transition-colors hover:text-gold"
              >
                Public domain · Wikimedia Commons
              </a>
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
