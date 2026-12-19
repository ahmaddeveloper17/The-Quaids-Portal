"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";

import { ResponsivePicture } from "@/components/shared/ResponsivePicture";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { DESKTOP_QUERY } from "@/lib/performance";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ParallaxImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  strength?: number;
  className?: string;
  imageClassName?: string;
  picture?: {
    base: string;
    widths: readonly number[];
    fallbackWidth: number;
    width: number;
    height: number;
  };
};

export function ParallaxImage({
  src,
  alt,
  sizes,
  priority = false,
  strength = 4,
  className,
  imageClassName,
  picture,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const enabled = isDesktop && !reducedMotion;

  useGSAP(
    () => {
      if (!enabled || !containerRef.current || !imageRef.current) {
        return;
      }

      gsap.fromTo(
        imageRef.current,
        { yPercent: -strength },
        {
          yPercent: strength,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: containerRef, dependencies: [enabled, strength], revertOnUpdate: true },
  );

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden", className)}>
      <div ref={imageRef} className={cn("absolute inset-0", enabled && "scale-[1.12]")}>
        {picture ? (
          <ResponsivePicture
            base={picture.base}
            widths={picture.widths}
            fallbackWidth={picture.fallbackWidth}
            width={picture.width}
            height={picture.height}
            sizes={sizes}
            alt={alt}
            fill
            priority={priority}
            className={cn("object-cover", imageClassName)}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={cn("object-cover", imageClassName)}
          />
        )}
      </div>
    </div>
  );
}
