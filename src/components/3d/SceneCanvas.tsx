"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { SCENE_CONFIG, type SceneTier } from "@/lib/performance";
import { cn } from "@/lib/utils";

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
};

function AdaptiveDpr({ enabled }: { enabled: boolean }) {
  const sampler = useRef({ elapsed: 0, frames: 0, applied: false });

  useFrame((state, delta) => {
    const sample = sampler.current;

    if (!enabled || sample.applied) {
      return;
    }

    sample.elapsed += delta;
    sample.frames += 1;

    if (sample.elapsed < 2) {
      return;
    }

    const fps = sample.frames / sample.elapsed;
    sample.elapsed = 0;
    sample.frames = 0;

    if (fps < 42) {
      sample.applied = true;
      const currentDpr = state.viewport.dpr;
      const nextDpr = Math.max(0.75, Math.round(currentDpr * 0.72 * 100) / 100);

      if (nextDpr < currentDpr) {
        state.setDpr(nextDpr);
      }
    }
  });

  return null;
}

export function SceneCanvas({ children, className, quality, camera, dpr }: SceneCanvasProps) {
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

  return (
    <div
      ref={containerRef}
      aria-hidden
      data-scene-tier={quality}
      className={cn("absolute inset-0", className)}
    >
      <Canvas
        dpr={dpr ?? config.dpr}
        frameloop={active ? "always" : "never"}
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
        <AdaptiveDpr enabled={quality !== "low"} />
        {children}
      </Canvas>
    </div>
  );
}
