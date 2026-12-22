"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from "react";

import { RevealText } from "@/components/animation/RevealText";
import { SceneErrorBoundary } from "@/components/3d/SceneErrorBoundary";
import { ButtonLink } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { ResponsivePicture } from "@/components/shared/ResponsivePicture";
import { PakistanFlagRing } from "@/components/shared/PakistanFlagDisc";
import { IMAGE_CREDITS } from "@/content/image-credits";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSceneTier } from "@/hooks/useSceneTier";
import { ANNIVERSARY_SHORT, SITE_TAGLINE } from "@/lib/constants";
import { LANDING_REVEAL_EVENT } from "@/lib/events";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HeroScene = dynamic(
  () => import("@/components/3d/HeroScene").then((module) => module.HeroScene),
  { ssr: false },
);

const DUST = [
  { top: "14%", left: "12%", size: 2, delay: "0s", duration: "16s", hideOnMobile: true },
  { top: "18%", left: "78%", size: 4, delay: "-3s", duration: "18s", hideOnMobile: false },
  { top: "27%", left: "64%", size: 1.5, delay: "-6s", duration: "14s", hideOnMobile: true },
  { top: "33%", left: "88%", size: 2, delay: "-9s", duration: "19s", hideOnMobile: false },
  { top: "41%", left: "26%", size: 2.5, delay: "-4s", duration: "15s", hideOnMobile: false },
  { top: "48%", left: "73%", size: 1.5, delay: "-11s", duration: "17s", hideOnMobile: true },
  { top: "57%", left: "17%", size: 2, delay: "-7s", duration: "20s", hideOnMobile: true },
  { top: "62%", left: "54%", size: 3, delay: "-2s", duration: "16s", hideOnMobile: false },
  { top: "70%", left: "90%", size: 2, delay: "-8s", duration: "14s", hideOnMobile: false },
  { top: "76%", left: "34%", size: 1.5, delay: "-5s", duration: "18s", hideOnMobile: true },
  { top: "84%", left: "68%", size: 2.5, delay: "-12s", duration: "15s", hideOnMobile: false },
  { top: "22%", left: "42%", size: 1.5, delay: "-10s", duration: "21s", hideOnMobile: true },
] as const;

const SCENE_LAYER_MOTION = [
  ["glow", 4],
  ["rings", -8],
  ["arches", -5],
  ["dust", -13],
] as const;

function StaticHeroBackdrop({ paused }: { paused: boolean }) {
  return (
    <div
      aria-hidden
      data-hero-backdrop="static"
      className={cn(
        "hero-parallax-backdrop absolute inset-0 overflow-hidden",
        paused && "hero-backdrop-paused",
      )}
    >
      <div data-hero-layer="glow" className="absolute inset-[-6%]">
        <div className="absolute top-[-16%] right-[-18%] size-[36rem] rounded-full bg-[radial-gradient(circle,_rgba(198,161,91,0.13)_0%,_transparent_62%)]" />
        <div className="absolute bottom-[-24%] left-[-14%] size-[30rem] rounded-full bg-[radial-gradient(circle,_rgba(1,65,28,0.34)_0%,_transparent_65%)]" />
      </div>

      <div data-hero-layer="rings" className="absolute inset-0">
        <div className="absolute top-[14.5rem] left-1/2 size-[min(24rem,100vw)] -translate-x-1/2 -translate-y-1/2 sm:size-[30rem] lg:top-1/2 lg:left-[calc(100vw-616px)] lg:size-[48rem] lg:translate-x-0 wide:left-[calc(50vw+88px)]">
          <div aria-hidden data-hero-flag className="pointer-events-none absolute inset-0">
            <PakistanFlagRing className="size-full" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,19,13,0.68)_0%,rgba(4,19,13,0.55)_10%,transparent_17%)] opacity-0 lg:opacity-100 xl:opacity-0" />
          </div>
          <div className="hero-ring-spin absolute inset-0 rounded-full border border-gold/15">
            <span className="absolute top-[-3px] left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-gold/70 shadow-[0_0_14px_rgba(198,161,91,0.75)]" />
          </div>
          <div className="hero-ring-spin-fast absolute inset-[26%] rounded-full border border-gold/15 border-t-gold/35" />
        </div>
      </div>

      <div data-hero-layer="arches" className="absolute inset-0">
        <div className="absolute top-[10%] right-[5%] hidden h-[62vh] w-[26rem] rounded-t-full border border-gold/15 lg:block" />
        <div className="absolute top-[20%] right-[11%] hidden h-[44vh] w-[18rem] rounded-t-full border border-gold/10 lg:block" />
      </div>

      <div data-hero-layer="dust" className="absolute inset-[-6%]">
        {DUST.map((dot, index) => (
          <span
            key={index}
            className={cn(
              "absolute rounded-full bg-gold/60 shadow-[0_0_12px_rgba(198,161,91,0.5)] motion-safe:animate-hero-drift",
              dot.hideOnMobile && "hidden sm:block",
            )}
            style={
              {
                top: dot.top,
                left: dot.left,
                width: dot.size,
                height: dot.size,
                animationDelay: dot.delay,
                animationDuration: dot.duration,
              } satisfies CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const tier = useSceneTier();
  const canRenderScene = !reducedMotion && tier !== "low";
  const [sceneMounted, setSceneMounted] = useState(false);
  const [heroInView, setHeroInView] = useState(true);
  const heroRef = useRef<HTMLElement>(null);
  const entranceRef = useRef<gsap.core.Timeline | null>(null);
  const portraitCredit = IMAGE_CREDITS.jinnah1910;

  useEffect(() => {
    if (!canRenderScene) {
      return;
    }

    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;
    let cancelled = false;

    const mount = () => {
      if (!cancelled) {
        setSceneMounted(true);
      }
    };

    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(mount, { timeout: 1600 });
      } else {
        timeoutHandle = window.setTimeout(mount, 350);
      }
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);

      if (idleHandle !== undefined) {
        window.cancelIdleCallback(idleHandle);
      }

      if (timeoutHandle !== undefined) {
        window.clearTimeout(timeoutHandle);
      }
    };
  }, [canRenderScene]);

  useGSAP(
    () => {
      const hero = heroRef.current;
      entranceRef.current = null;

      if (!hero || reducedMotion) {
        return;
      }

      const q = gsap.utils.selector(hero);
      const headingPrimary = q('[data-hero-line="primary"] [data-reveal-word]');
      const headingAccent = q('[data-hero-line="accent"] [data-reveal-word]');
      const portrait = q("[data-hero-portrait]")[0];
      const portraitFrame = q("[data-hero-portrait-frame]")[0];
      const portraitImage = q("[data-hero-portrait-image]")[0];
      const flag = q("[data-hero-flag]")[0];
      const caption = q("[data-hero-caption]")[0];
      const supporting = q("[data-hero-reveal]");

      gsap.set([...headingPrimary, ...headingAccent], { yPercent: 115, opacity: 0 });
      gsap.set(headingAccent, { color: "rgb(243, 239, 229)" });

      if (flag) {
        gsap.set(flag, { opacity: 0, scale: 0.92, y: 14 });
      }

      if (portraitFrame) {
        gsap.set(portraitFrame, { opacity: 0, y: 28, scale: 0.965 });
      }

      if (portraitImage) {
        gsap.set(portraitImage, { scale: 1.08 });
      }

      if (caption) {
        gsap.set(caption, { opacity: 0, y: 8 });
      }

      if (supporting.length) {
        gsap.set(supporting, { opacity: 0, y: 14 });
      }

      const entrance = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

      if (flag) {
        entrance.to(flag, { opacity: 1, scale: 1, y: 0, duration: 1.25, ease: "power2.out" }, 0.05);
      }

      if (portraitFrame) {
        entrance.to(portraitFrame, { opacity: 1, y: 0, scale: 1, duration: 1.05 }, 0.05);
      }

      if (portraitImage) {
        entrance.to(portraitImage, { scale: 1, duration: 1.45, ease: "power2.out" }, 0.05);
      }

      entrance
        .to(headingPrimary, { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.085 }, 0.12)
        .to(headingAccent, { yPercent: 0, opacity: 1, duration: 0.95 }, 0.26)
        .to(headingAccent, { color: "rgb(198, 161, 91)", duration: 0.9, ease: "power2.out" }, 0.38);

      if (caption) {
        entrance.to(caption, { opacity: 1, y: 0, duration: 0.7 }, 0.42);
      }

      if (supporting.length) {
        entrance.to(supporting, { opacity: 1, y: 0, duration: 0.75, stagger: 0.085 }, 0.36);
      }

      entranceRef.current = entrance;

      if (!portrait) {
        return;
      }

      const scrollTimeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      scrollTimeline.to(portrait, { y: -24, scale: 1.035, ease: "none" }, 0);

      const copy = q("[data-hero-copy]")[0];

      if (copy) {
        scrollTimeline.to(copy, { y: -18, opacity: 0.76, ease: "none" }, 0);
      }

      for (const [name, yPercent] of SCENE_LAYER_MOTION) {
        const layer = q(`[data-hero-layer="${name}"]`)[0];

        if (layer) {
          scrollTimeline.to(layer, { yPercent, ease: "none" }, 0);
        }
      }
    },
    {
      scope: heroRef,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    },
  );

  useEffect(() => {
    const timeline = entranceRef.current;

    if (!timeline || reducedMotion) {
      return;
    }

    const loader = document.querySelector("[data-landing-loader]");

    if (!loader) {
      timeline.play(0);
      return;
    }

    const play = () => timeline.play(0);
    const fallback = window.setTimeout(play, 3200);

    window.addEventListener(LANDING_REVEAL_EVENT, play, { once: true });

    return () => {
      window.removeEventListener(LANDING_REVEAL_EVENT, play);
      window.clearTimeout(fallback);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero || reducedMotion) {
      return;
    }

    const pointerQuery = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
    );
    let frame = 0;
    let targetX = 0;
    let targetY = 0;

    const apply = () => {
      frame = 0;
      hero.style.setProperty("--hero-parallax-x", targetX.toFixed(3));
      hero.style.setProperty("--hero-parallax-y", targetY.toFixed(3));
    };

    const schedule = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(apply);
      }
    };

    const reset = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!pointerQuery.matches || event.pointerType === "touch") {
        return;
      }

      const rect = hero.getBoundingClientRect();

      if (rect.width === 0 || rect.height === 0) {
        return;
      }

      targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      schedule();
    };

    const handleQueryChange = () => {
      if (!pointerQuery.matches) {
        reset();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    pointerQuery.addEventListener("change", handleQueryChange);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      pointerQuery.removeEventListener("change", handleQueryChange);

      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      hero.style.removeProperty("--hero-parallax-x");
      hero.style.removeProperty("--hero-parallax-y");
    };
  }, [reducedMotion]);

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry) {
          setHeroInView(entry.isIntersecting);
        }
      },
      { rootMargin: "120px" },
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  const showScene = canRenderScene && sceneMounted;
  const backdropPaused = showScene || !heroInView;

  const handleScrollCue = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion) {
      return;
    }

    const target = document.getElementById("introduction");

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={heroRef}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-emerald text-ivory"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-30 bg-[linear-gradient(180deg,_#04130d_0%,_#071e16_48%,_#09251b_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-30 bg-[radial-gradient(ellipse_at_80%_30%,_rgba(198,161,91,0.14),_transparent_55%),radial-gradient(ellipse_at_8%_12%,_rgba(1,65,28,0.5),_transparent_55%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,_rgba(4,19,13,0.78)_0%,_rgba(4,19,13,0.3)_46%,_transparent_72%)]"
      />

      <div
        data-hero-media={showScene ? "webgl" : "static"}
        className="absolute inset-x-0 top-0 -z-10 h-svh overflow-hidden"
      >
        <StaticHeroBackdrop paused={backdropPaused} />
        {showScene ? (
          <SceneErrorBoundary>
            <div className="absolute inset-0 motion-safe:animate-scene-fade">
              <HeroScene quality={tier} />
            </div>
          </SceneErrorBoundary>
        ) : null}
      </div>

      <Container size="wide" className="relative z-10 flex flex-1 flex-col pb-14 lg:pb-20">
        <div className="grid flex-1 items-center gap-7 pt-24 sm:gap-9 sm:pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pt-28">
          <div data-hero-copy className="order-2 max-w-2xl lg:order-1">
            <p
              data-hero-reveal
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-kicker font-medium text-gold uppercase"
            >
              <span aria-hidden className="h-px w-6 bg-gold/60" />
              {ANNIVERSARY_SHORT}
              <span aria-hidden className="text-gold/50">
                —
              </span>
              150 Years of Legacy
            </p>

            <h1
              id="hero-title"
              className="mt-5 font-display text-[clamp(2.375rem,5.6vw,5rem)] leading-[0.95] tracking-[-0.02em] sm:mt-6"
            >
              <span data-hero-line="primary" className="block text-ivory">
                <RevealText text="Muhammad Ali" animate={false} />
              </span>{" "}
              <span data-hero-line="accent" className="mt-1 block text-gold italic">
                <RevealText text="Jinnah" animate={false} />
              </span>
            </h1>

            <p
              data-hero-reveal
              className="mt-5 font-display text-xl text-ivory/85 italic sm:text-2xl"
            >
              {SITE_TAGLINE}
            </p>

            <p
              data-hero-reveal
              className="mt-5 max-w-xl text-[0.975rem] leading-[1.8] text-ivory/75 sm:text-base"
            >
              The story of a lawyer, statesman, and the vision that gave birth to a nation — told
              through verified history, archival photographs, and immersive digital experiences.
            </p>

            <div
              data-hero-reveal
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <ButtonLink href="/biography" size="lg" className="w-full sm:w-auto">
                Explore His Journey
                <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
              </ButtonLink>
              <ButtonLink
                href="/timeline"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                View the Timeline
              </ButtonLink>
            </div>
          </div>

          <figure
            data-hero-portrait
            className="order-1 mx-auto w-full max-w-[13.5rem] sm:max-w-[16rem] lg:order-2 lg:mx-0 lg:ml-auto lg:max-w-[24rem]"
          >
            <div className="hero-parallax-portrait relative">
              <div
                data-hero-portrait-frame
                className="relative z-10 overflow-hidden rounded-t-full rounded-b-[0.375rem] border border-gold/30 bg-deep-green/60 p-1.5 shadow-[0_36px_100px_rgba(0,0,0,0.5)] sm:p-2"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[0.25rem]">
                  <div data-hero-portrait-image className="absolute inset-0">
                    <ResponsivePicture
                      base="/images/optimized/hero-portrait-1910"
                      widths={[384, 512, 640, 768, 900]}
                      fallbackWidth={640}
                      sizes="(min-width: 1024px) 384px, (min-width: 640px) 256px, 216px"
                      alt="Muhammad Ali Jinnah, photographed circa 1910, wearing a dark suit and tie."
                      width={900}
                      height={1090}
                      fill
                      priority
                      className="object-cover object-[50%_18%] saturate-[0.85]"
                    />
                  </div>
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep-green/80 via-transparent via-45% to-transparent"
                  />
                </div>
              </div>
            </div>
            <figcaption
              data-hero-caption
              className="mt-3 flex flex-col gap-0.5 px-1 text-center text-[0.6875rem] leading-relaxed text-ivory/65 lg:text-left"
            >
              <span>Muhammad Ali Jinnah, circa 1910.</span>
              <a
                href={portraitCredit.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-center tracking-[0.12em] uppercase underline underline-offset-4 transition-colors hover:text-gold lg:self-start"
              >
                Public domain · Wikimedia Commons
              </a>
            </figcaption>
          </figure>
        </div>

        <a
          href="#introduction"
          data-hero-scroll-cue
          data-hero-reveal
          onClick={handleScrollCue}
          className="group mt-8 inline-flex flex-col items-center gap-2.5 self-center rounded-full px-4 py-2 text-[0.625rem] font-medium tracking-[0.26em] text-ivory/60 uppercase transition-colors duration-300 hover:text-gold focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none lg:absolute lg:bottom-3 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2"
        >
          <span>Scroll to explore</span>
          <span
            aria-hidden
            style={!heroInView ? { animationPlayState: "paused" } : undefined}
            className="hero-scroll-cue relative block h-7 w-px overflow-hidden bg-ivory/15"
          >
            <span className="hero-scroll-cue absolute inset-x-0 top-0 block h-4 bg-gradient-to-b from-transparent via-gold to-gold" />
          </span>
        </a>
      </Container>
    </section>
  );
}
