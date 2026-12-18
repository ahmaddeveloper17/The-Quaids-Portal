"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ParallaxImage } from "@/components/animation/ParallaxImage";
import { RevealText } from "@/components/animation/RevealText";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { SectionKicker } from "@/components/shared/SectionKicker";
import { JOURNEY_CHAPTERS } from "@/content/biography";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSceneTier } from "@/hooks/useSceneTier";
import { DESKTOP_QUERY } from "@/lib/performance";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const JourneyScene = dynamic(
  () => import("@/components/3d/JourneyScene").then((module) => module.JourneyScene),
  { ssr: false },
);

const LAYOUTS = [
  {
    text: "lg:col-span-5 lg:col-start-1",
    image: "lg:col-span-4 lg:col-start-8",
  },
  {
    text: "lg:col-span-5 lg:col-start-8",
    image: "lg:col-span-4 lg:col-start-2",
  },
  {
    text: "lg:col-span-5 lg:col-start-1",
    image: "lg:col-span-4 lg:col-start-8",
  },
  {
    text: "lg:col-span-5 lg:col-start-8",
    image: "lg:col-span-4 lg:col-start-2",
  },
  {
    text: "lg:col-span-5 lg:col-start-1",
    image: "lg:col-span-4 lg:col-start-8",
  },
] as const;

const IMAGE_ASPECTS = [
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[4/5]",
] as const;

const IMAGE_POSITIONS = [
  "object-center",
  "object-[50%_16%]",
  "object-center",
  "object-center",
  "object-[50%_18%]",
] as const;

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const tier = useSceneTier();
  const use3d = !reducedMotion && isDesktop && tier !== "low";
  const [sceneMounted, setSceneMounted] = useState(false);

  useEffect(() => {
    const track = trackRef.current;

    if (!use3d || !track) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSceneMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px 0px" },
    );

    observer.observe(track);

    return () => observer.disconnect();
  }, [use3d]);

  useGSAP(
    () => {
      if (!use3d || !trackRef.current) {
        return;
      }

      const trigger = ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
        onRefresh: (self) => {
          progressRef.current = self.progress;
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: sectionRef, dependencies: [use3d], revertOnUpdate: true },
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-labelledby="journey-title"
      className="relative isolate scroll-mt-24 overflow-x-clip bg-deep-green text-ivory"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_0%,_rgba(1,65,28,0.45),_transparent_55%),linear-gradient(180deg,_#061a13_0%,_#09251b_45%,_#04120d_100%)]"
      />
      <div
        aria-hidden
        className="bg-editorial-grid absolute inset-0 -z-20 [mask-image:linear-gradient(to_bottom,black,transparent_35%,transparent_75%,black)] opacity-50"
      />

      <Container size="wide" className="relative z-10 pt-24 pb-10 md:pt-32 md:pb-14">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <SectionKicker>II · The Journey · Five Chapters</SectionKicker>
            <h2 id="journey-title" className="mt-5 max-w-3xl font-display text-h2 text-ivory">
              <RevealText text="From Karachi to a new nation." />
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-md text-base leading-relaxed text-ivory/65">
              Scroll through the turning points of a life that changed the map of South Asia. Each
              chapter is drawn from the historical sources listed alongside it.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.625rem] tracking-[0.2em] text-ivory/55 uppercase">
              {JOURNEY_CHAPTERS.map((chapter) => (
                <span key={chapter.id} className="flex items-center gap-2">
                  <span className="text-gold/80">{chapter.number}</span>
                  {chapter.period}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <div ref={trackRef} className="relative">
        <div
          aria-hidden
          className="pointer-events-none sticky top-0 z-0 -mb-[100svh] hidden h-svh overflow-hidden lg:block"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,_rgba(1,65,28,0.35),_transparent_62%)]" />
          {use3d ? (
            sceneMounted ? (
              <JourneyScene progress={progressRef} quality={tier} />
            ) : null
          ) : (
            <div className="absolute inset-0">
              <div className="absolute top-[18%] left-1/2 h-[64vh] w-[38vw] -translate-x-1/2 rounded-t-full border border-gold/15" />
              <div className="absolute top-[26%] left-1/2 h-[46vh] w-[26vw] -translate-x-1/2 rounded-t-full border border-gold/[0.08]" />
              <div className="absolute top-[33%] left-1/2 h-[30vh] w-[16vw] -translate-x-1/2 rounded-t-full border border-gold/[0.05]" />
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-deep-green to-transparent" />
        </div>

        <ol className="relative z-10">
          {JOURNEY_CHAPTERS.map((chapter, index) => {
            const layout = LAYOUTS[index] ?? LAYOUTS[0];
            const aspect = IMAGE_ASPECTS[index] ?? "aspect-[4/3]";
            const imagePosition = IMAGE_POSITIONS[index] ?? "object-center";

            return (
              <li
                key={chapter.id}
                id={chapter.id}
                className="flex min-h-svh items-center py-20 md:py-24"
              >
                <Container size="wide" className="w-full">
                  <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    <div className={cn("order-2 lg:order-none lg:row-start-1", layout?.text)}>
                      <div className="relative border border-gold/15 bg-gradient-to-br from-[#0a2a1f] via-[#071d15] to-deep-green p-7 shadow-deep md:p-10">
                        <span aria-hidden className="absolute top-0 left-0 h-px w-16 bg-gold/70" />
                        <span aria-hidden className="absolute top-0 left-0 h-16 w-px bg-gold/70" />

                        <div className="flex items-center justify-between gap-4">
                          <span
                            aria-hidden
                            className="font-display text-5xl leading-none text-gold/35"
                          >
                            {chapter.number}
                          </span>
                          <span className="text-right text-[0.625rem] font-medium tracking-[0.24em] text-gold uppercase">
                            Chapter {index + 1} of {JOURNEY_CHAPTERS.length} · {chapter.period}
                          </span>
                        </div>

                        <h3 className="mt-6 font-display text-h3 text-ivory">{chapter.title}</h3>
                        <p className="mt-4 text-sm leading-[1.85] text-ivory/75 md:text-[0.9375rem]">
                          {chapter.summary}
                        </p>

                        {"note" in chapter && chapter.note ? (
                          <p className="mt-4 border-l border-gold/40 pl-4 text-xs leading-relaxed text-ivory/60">
                            {chapter.note}
                          </p>
                        ) : null}

                        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-gold/10 pt-5">
                          <SourceLinks ids={chapter.sourceIds} />
                          <Link
                            href={chapter.href}
                            className="group inline-flex shrink-0 items-center gap-2 text-[0.6875rem] font-medium tracking-[0.18em] text-gold uppercase transition-colors hover:text-gold-light"
                          >
                            Explore further
                            <ArrowUpRight
                              aria-hidden
                              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.75}
                            />
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div className={cn("order-1 lg:order-none lg:row-start-1", layout?.image)}>
                      <figure>
                        <div className="relative border border-gold/20 bg-deep-green/70 p-2 shadow-deep">
                          <ParallaxImage
                            src={chapter.image.src}
                            alt={chapter.image.alt}
                            sizes="(min-width: 1024px) 36vw, 92vw"
                            strength={4}
                            className={aspect}
                            imageClassName={cn("saturate-[0.82]", imagePosition)}
                          />
                          <span
                            aria-hidden
                            className="pointer-events-none absolute inset-2 ring-1 ring-ivory/10 ring-inset"
                          />
                        </div>
                        <figcaption className="mt-3 flex flex-col gap-1.5 text-[0.6875rem] leading-relaxed text-ivory/55">
                          <span>{chapter.imageCredit.sourceTitle}</span>
                          <a
                            href={chapter.imageCredit.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="self-start tracking-[0.12em] uppercase underline underline-offset-4 transition-colors hover:text-gold"
                          >
                            {chapter.imageCredit.license} · {chapter.imageCredit.institution}
                          </a>
                        </figcaption>
                      </figure>
                    </div>
                  </article>
                </Container>
              </li>
            );
          })}
        </ol>
      </div>

      <Container size="wide" className="relative z-10 pb-20 md:pb-28">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-gold/15 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-relaxed text-ivory/65">
            This is a brief journey through a long life. The complete chronology, with source notes
            for every date, continues in the biography and interactive timeline.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/biography"
              className="inline-flex h-11 items-center justify-center border border-gold/40 px-6 text-xs font-medium tracking-[0.18em] text-ivory uppercase transition-colors hover:border-gold hover:bg-gold/10"
            >
              Full Biography
            </Link>
            <Link
              href="/timeline"
              className="inline-flex h-11 items-center justify-center bg-gold px-6 text-xs font-medium tracking-[0.18em] text-deep-green uppercase transition-colors hover:bg-gold-light"
            >
              Interactive Timeline
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
