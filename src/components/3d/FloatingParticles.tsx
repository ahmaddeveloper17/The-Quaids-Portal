"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, Color, type Points } from "three";

type FloatingParticlesProps = {
  count: number;
  area?: [number, number, number];
  center?: [number, number, number];
  size?: number;
  opacity?: number;
  speed?: number;
};

function createSeededRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

const DEFAULT_AREA: [number, number, number] = [12, 7, 6];
const DEFAULT_CENTER: [number, number, number] = [0, 0.4, -1.5];

export function FloatingParticles({
  count,
  area = DEFAULT_AREA,
  center = DEFAULT_CENTER,
  size = 0.05,
  opacity = 0.55,
  speed = 0.014,
}: FloatingParticlesProps) {
  const pointsRef = useRef<Points>(null);

  const { positions, colors } = useMemo(() => {
    const positionArray = new Float32Array(count * 3);
    const colorArray = new Float32Array(count * 3);
    const gold = new Color("#c6a15b");
    const ivory = new Color("#f3efe5");
    const green = new Color("#7fb59a");
    const random = createSeededRandom(
      20260814 + count * 131 + Math.round(area[0] * 17 + area[1] * 31 + center[0] * 7),
    );

    for (let i = 0; i < count; i += 1) {
      positionArray[i * 3] = (random() - 0.5) * area[0] + center[0];
      positionArray[i * 3 + 1] = (random() - 0.5) * area[1] + center[1];
      positionArray[i * 3 + 2] = (random() - 0.5) * area[2] + center[2];

      const roll = random();
      const color = roll > 0.72 ? ivory : roll > 0.4 ? gold : green;
      colorArray[i * 3] = color.r;
      colorArray[i * 3 + 1] = color.g;
      colorArray[i * 3 + 2] = color.b;
    }

    return { positions: positionArray, colors: colorArray };
  }, [area, center, count]);

  useFrame((state) => {
    const points = pointsRef.current;

    if (!points) {
      return;
    }

    const elapsed = state.clock.elapsedTime;
    points.rotation.y = elapsed * speed;
    points.rotation.x = Math.sin(elapsed * 0.08) * 0.04;
    points.position.y = Math.sin(elapsed * 0.22) * 0.1;
  });

  if (count <= 0) {
    return null;
  }

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        transparent
        opacity={opacity}
        size={size}
        sizeAttenuation
        depthWrite={false}
        blending={AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}
