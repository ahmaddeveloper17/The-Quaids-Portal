"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

import { SCENE_CONFIG, type SceneTier } from "@/lib/performance";
import { cn } from "@/lib/utils";

type Invalidator = () => void;

type SceneCanvasProps = {
  children: ReactNode;
  className?: string;
  quality: SceneTier;
  camera?: {
    position: [number, number, number];
    fov: number;
    near?: number;
    far?: number;
  };
  dpr?: [number, number];
  renderMode?: "continuous" | "demand";
  invalidateRef?: RefObject<Invalidator | null>;
};

function AdaptiveDpr({ enabled }: { enabled: boolean }) {
  const sampler = useRef({ start: 0, frames: 0, done: false });

  useFrame((state) => {
    const sample = sampler.current;

    if (!enabled || sample.done) {
      return;
    }

    const now = performance.now();

    if (sample.start === 0) {
      sample.start = now;
      return;
    }

    sample.frames += 1;
    const elapsed = (now - sample.start) / 1000;

    if (elapsed < 2.5) {
      return;
    }

    const fps = sample.frames / elapsed;
    sample.start = now;
    sample.frames = 0;

    if (fps < 42) {
      sample.done = true;
      const currentDpr = state.viewport.dpr;
      const nextDpr = Math.max(0.75, Math.round(currentDpr * 0.72 * 100) / 100);

      if (nextDpr < currentDpr) {
        state.setDpr(nextDpr);
      }
    }
  });

  return null;
}

function InvalidateBridge({ targetRef }: { targetRef?: RefObject<Invalidator | null> }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (!targetRef) {
      return;
    }

    targetRef.current = invalidate;

    return () => {
      targetRef.current = null;
    };
  }, [invalidate, targetRef]);

  return null;
}

export function SceneCanvas({
  children,
  className,
  quality,
  camera,
  dpr,
  renderMode = "continuous",
  invalidateRef,
}: SceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const config = SCENE_CONFIG[quality];

  useEffect(() => {
    const element = containerRef.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "160px" },
    );

    observer.observe(element);

    const handleVisibility = () => setPageVisible(!document.hidden);
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const active = inView && pageVisible;
  const frameloop = active ? (renderMode === "demand" ? "demand" : "always") : "never";

  return (
    <div
      ref={containerRef}
      aria-hidden
      data-scene-tier={quality}
      className={cn("absolute inset-0", className)}
    >
      <Canvas
        dpr={dpr ?? config.dpr}
        frameloop={frameloop}
        resize={{ scroll: false }}
        camera={camera ?? { position: [0, 0, 6], fov: 40, near: 0.1, far: 80 }}
        gl={{
          antialias: config.antialias,
          alpha: true,
          powerPreference: quality === "high" ? "high-performance" : "default",
          depth: true,
          stencil: false,
        }}
        style={{ pointerEvents: "none", background: "transparent" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <InvalidateBridge targetRef={invalidateRef} />
        <AdaptiveDpr enabled={quality !== "low" && renderMode === "continuous"} />
        {children}
      </Canvas>
    </div>
  );
}
