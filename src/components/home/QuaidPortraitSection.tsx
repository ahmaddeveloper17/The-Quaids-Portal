"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { RevealText } from "@/components/animation/RevealText";
import { SceneErrorBoundary } from "@/components/3d/SceneErrorBoundary";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { SectionKicker } from "@/components/shared/SectionKicker";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSceneTier } from "@/hooks/useSceneTier";
import { DESKTOP_QUERY } from "@/lib/performance";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const QuaidScene = dynamic(
  () => import("@/components/3d/QuaidScene").then((module) => module.QuaidScene),
  { ssr: false },
);

const STAGES = [
  {
    number: "01",
    label: "The portrait",
    title: "A likeness drawn from 1945.",
    body: "The face is drawn from a 1945 portrait of Quaid-e-Azam Muhammad Ali Jinnah and set within a bronze rim. His likeness is rendered as a relief, faithful to the archival photograph rather than an imagined reconstruction.",
  },
  {
    number: "02",
    label: "The emblem",
    title: "A reverse that carries Pakistan.",
    body: "Turn the medallion over and a deep green field appears, bearing the crescent and five-pointed star of Pakistan. The emblem is modelled in metal, echoing the flag raised at the birth of the state he founded.",
  },
  {
    number: "03",
    label: "The turn",
    title: "One scroll, one full revolution.",
    body: "As the page moves, the medallion turns from the face of the Quaid-e-Azam to the emblem of Pakistan and back again, closing the circle where the journey began.",
  },
] as const;

function StaticMedallion({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <div aria-hidden className={cn("relative", className)}>
      <div className="absolute -inset-[14%] rounded-full border border-gold/15" />
      <div className="absolute -inset-[7%] rounded-full border border-gold/25" />
      <div className="absolute inset-0 rounded-full border-[0.4rem] border-gold/80 bg-deep-green p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)]">
        <div className="relative size-full overflow-hidden rounded-full border border-gold/50">
          <Image
            src="/images/3d/jinnah-medallion.webp"
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 36vw, 72vw"
            className="object-cover saturate-[0.9]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.18),transparent_45%)]" />
        </div>
      </div>
    </div>
  );
}

export function QuaidPortraitSection() {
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
      { rootMargin: "800px 0px" },
    );

    observer.observe(track);

    return () => observer.disconnect();
  }, [use3d]);

  useGSAP(
    () => {
      if (!use3d || !trackRef.current) {
        return;
      }

      const sync = (self: ScrollTrigger) => {
        progressRef.current = self.progress;
      };

      const trigger = ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: sync,
        onRefresh: sync,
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
      id="quaid-medallion"
      aria-labelledby="quaid-medallion-title"
      className="relative isolate scroll-mt-24 overflow-x-clip bg-deep-green text-ivory"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,_#04120d_0%,_#082319_48%,_#051710_100%)]"
      />

      <Container size="wide" className="relative z-10 pt-24 pb-10 md:pt-32 md:pb-14">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <SectionKicker>Quaid-e-Azam — A Portrait in Bronze</SectionKicker>
            <h2
              id="quaid-medallion-title"
              className="mt-5 max-w-3xl font-display text-h2 text-ivory"
            >
              <RevealText text="The Quaid-e-Azam, cast in bronze." />
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-md text-base leading-relaxed text-ivory/70">
              A bronze medallion bearing the likeness of Quaid-e-Azam Muhammad Ali Jinnah, drawn
              from his 1945 portrait. Scroll slowly to turn it from his face to the emblem and back
              again.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/60">
              One side carries the Quaid-e-Azam&apos;s face; the other bears the crescent and star
              of Pakistan. The portrait is a bronze relief, faithful to the archival photograph and
              not a reconstructed likeness.
            </p>
          </div>
        </div>
      </Container>

      <div ref={trackRef} className="relative">
        <div
          aria-hidden
          className="pointer-events-none sticky top-0 z-0 -mb-[100svh] hidden h-svh overflow-hidden lg:block"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_67%_48%,_rgba(18,92,62,0.34),_transparent_58%)]" />
          {use3d ? (
            sceneMounted ? (
              <SceneErrorBoundary>
                <QuaidScene progress={progressRef} quality={tier} />
              </SceneErrorBoundary>
            ) : null
          ) : (
            <StaticMedallion className="absolute top-1/2 left-[67%] aspect-square w-[min(58vh,34rem)] -translate-x-1/2 -translate-y-1/2" />
          )}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-deep-green to-transparent" />
          <div className="absolute right-[var(--gutter)] bottom-8 hidden items-center gap-2 text-[0.6875rem] font-medium tracking-[0.18em] text-ivory/50 uppercase xl:flex">
            <ArrowDown
              aria-hidden
              className="size-3.5 motion-safe:animate-bounce"
              strokeWidth={1.75}
            />
            Scroll to turn
          </div>
        </div>

        <ol className="relative z-10 hidden lg:block">
          {STAGES.map((stage, index) => (
            <li key={stage.number} className="flex min-h-svh items-center py-24">
              <Container size="wide" className="w-full">
                <article className="grid grid-cols-12">
                  <div className="col-span-5 max-w-lg">
                    <div className="relative isolate">
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -inset-x-12 -inset-y-14 -z-10 hidden bg-[radial-gradient(ellipse_at_center,_rgba(5,23,16,0.92)_0%,_rgba(5,23,16,0.55)_50%,_transparent_76%)] lg:block"
                      />

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-kicker font-medium text-gold uppercase">
                        <span>{stage.number}</span>
                        <span aria-hidden className="h-px w-7 bg-gold/45" />
                        <span className="text-ivory/70">{stage.label}</span>
                      </div>

                      <h3 className="mt-4 font-display text-h3 text-ivory">{stage.title}</h3>
                      <p className="mt-4 text-[0.975rem] leading-[1.85] text-ivory/80 md:text-base">
                        {stage.body}
                      </p>

                      {index === STAGES.length - 1 ? (
                        <div className="mt-8 border-t border-gold/15 pt-6">
                          <div className="flex flex-wrap gap-3">
                            <Link
                              href="/family-tree"
                              className="group inline-flex h-11 items-center justify-center gap-2 bg-gold px-6 text-xs font-medium tracking-[0.16em] text-deep-green uppercase transition-colors hover:bg-gold-light"
                            >
                              Meet the family
                              <ArrowUpRight
                                aria-hidden
                                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                strokeWidth={1.75}
                              />
                            </Link>
                            <Link
                              href="/biography"
                              className="inline-flex h-11 items-center justify-center border border-gold/40 px-6 text-xs font-medium tracking-[0.16em] text-ivory uppercase transition-colors hover:border-gold hover:bg-gold/10"
                            >
                              Full biography
                            </Link>
                          </div>
                          <SourceLinks ids={["commons-jinnah-1945"]} className="mt-6" />
                        </div>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Container>
            </li>
          ))}
        </ol>

        <div className="relative z-10 lg:hidden">
          <Container size="wide" className="pt-6 pb-20 md:pb-24">
            <StaticMedallion className="mx-auto aspect-square w-[min(76vw,22rem)]" />

            <ol className="mt-14 space-y-10">
              {STAGES.map((stage) => (
                <li key={stage.number}>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-kicker font-medium text-gold uppercase">
                    <span>{stage.number}</span>
                    <span aria-hidden className="h-px w-7 bg-gold/45" />
                    <span className="text-ivory/70">{stage.label}</span>
                  </div>
                  <h3 className="mt-3 font-display text-h3 text-ivory">{stage.title}</h3>
                  <p className="mt-3 text-[0.975rem] leading-[1.85] text-ivory/80">{stage.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 border-t border-gold/15 pt-6">
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/family-tree"
                  className="group inline-flex h-11 items-center justify-center gap-2 bg-gold px-6 text-xs font-medium tracking-[0.16em] text-deep-green uppercase transition-colors hover:bg-gold-light"
                >
                  Meet the family
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
                <Link
                  href="/biography"
                  className="inline-flex h-11 items-center justify-center border border-gold/40 px-6 text-xs font-medium tracking-[0.16em] text-ivory uppercase transition-colors hover:border-gold hover:bg-gold/10"
                >
                  Full biography
                </Link>
              </div>
              <SourceLinks ids={["commons-jinnah-1945"]} className="mt-6" />
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
