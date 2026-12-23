"use client";

import { useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import {
  CanvasTexture,
  ClampToEdgeWrapping,
  MathUtils,
  SRGBColorSpace,
  type Group,
  type Mesh,
} from "three";

import { SCENE_CONFIG, type SceneTier } from "@/lib/performance";

import { FloatingParticles } from "./FloatingParticles";
import { SceneCanvas } from "./SceneCanvas";

type QuaidSceneProps = {
  progress: { current: number };
  quality: SceneTier;
};

type QuaidMedallionProps = {
  progress: { current: number };
  quality: SceneTier;
  stageX: number;
};

const PARTICLE_AREA: [number, number, number] = [12, 8, 6];
const PARTICLE_CENTER: [number, number, number] = [1, 0.2, -1.6];

function PortraitFace() {
  const portrait = useTexture("/images/3d/jinnah-medallion.webp", (texture) => {
    texture.colorSpace = SRGBColorSpace;
    texture.wrapS = ClampToEdgeWrapping;
    texture.wrapT = ClampToEdgeWrapping;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  });

  return (
    <mesh position={[0, 0, 0.158]}>
      <circleGeometry args={[1.92, 96]} />
      <meshStandardMaterial map={portrait} color="#f2e8d6" metalness={0.08} roughness={0.62} />
    </mesh>
  );
}

function drawStar(
  context: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  outerRadius: number,
  innerRadius: number,
  rotation: number,
) {
  context.beginPath();

  for (let index = 0; index < 10; index += 1) {
    const radius = index % 2 === 0 ? outerRadius : innerRadius;
    const angle = rotation - Math.PI / 2 + (index * Math.PI) / 5;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;

    if (index === 0) {
      context.moveTo(x, y);
    } else {
      context.lineTo(x, y);
    }
  }

  context.closePath();
  context.fill();
}

function createEmblemTexture(size: number): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");

  if (!context) {
    const fallback = new CanvasTexture(canvas);
    fallback.colorSpace = SRGBColorSpace;
    return fallback;
  }

  const center = size / 2;
  const cream = "#f3efe5";
  const gold = "#c6a15b";

  context.fillStyle = "#052017";
  context.fillRect(0, 0, size, size);

  const background = context.createRadialGradient(
    center * 1.2,
    center * 0.8,
    size * 0.05,
    center,
    center,
    size * 0.56,
  );
  background.addColorStop(0, "#176445");
  background.addColorStop(0.55, "#0b3a2a");
  background.addColorStop(1, "#041b14");
  context.fillStyle = background;
  context.fillRect(0, 0, size, size);

  context.strokeStyle = gold;
  context.lineWidth = size * 0.018;
  context.beginPath();
  context.arc(center, center, size * 0.43, 0, Math.PI * 2);
  context.stroke();

  context.strokeStyle = "rgba(243,239,229,0.32)";
  context.lineWidth = size * 0.004;
  context.beginPath();
  context.arc(center, center, size * 0.392, 0, Math.PI * 2);
  context.stroke();

  const crescentX = center - size * 0.045;
  const crescentY = center;
  const crescentRadius = size * 0.175;
  const opening = 0.86;

  context.fillStyle = cream;
  context.beginPath();
  context.arc(crescentX, crescentY, crescentRadius, opening, Math.PI * 2 - opening, false);
  context.arc(
    crescentX + crescentRadius * 0.38,
    crescentY,
    crescentRadius * 0.82,
    Math.PI * 2 - opening * 1.04,
    opening * 1.04,
    true,
  );
  context.closePath();
  context.fill();

  drawStar(context, center + size * 0.1, center - size * 0.02, size * 0.062, size * 0.026, 0.12);

  context.fillStyle = "rgba(198,161,91,0.65)";
  const dotRadius = size * 0.006;

  for (let index = 0; index < 32; index += 1) {
    const angle = (index / 32) * Math.PI * 2;
    const x = center + Math.cos(angle) * size * 0.455;
    const y = center + Math.sin(angle) * size * 0.455;
    context.beginPath();
    context.arc(x, y, dotRadius, 0, Math.PI * 2);
    context.fill();
  }

  const shade = context.createLinearGradient(0, 0, size, size);
  shade.addColorStop(0, "rgba(255,255,255,0.14)");
  shade.addColorStop(0.45, "rgba(255,255,255,0)");
  shade.addColorStop(1, "rgba(0,0,0,0.24)");
  context.fillStyle = shade;
  context.fillRect(0, 0, size, size);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = ClampToEdgeWrapping;
  texture.wrapT = ClampToEdgeWrapping;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function QuaidMedallion({ progress, quality, stageX }: QuaidMedallionProps) {
  const stageRef = useRef<Group>(null);
  const coinRef = useRef<Group>(null);
  const haloRef = useRef<Mesh>(null);
  const orbitRef = useRef<Mesh>(null);
  const glowRef = useRef<Mesh>(null);
  const smoothed = useRef(0);
  const config = SCENE_CONFIG[quality];
  const textureSize = quality === "high" ? 768 : 512;
  const emblem = useMemo(() => createEmblemTexture(textureSize), [textureSize]);
  const segments = config.ringSegments;
  const faceSegments = quality === "high" ? 96 : 64;

  useEffect(() => {
    return () => {
      emblem.dispose();
    };
  }, [emblem]);

  useFrame((state, delta) => {
    const target = MathUtils.clamp(progress.current, 0, 1);
    const step = 1 - Math.exp(-4.2 * Math.min(delta, 0.1));
    smoothed.current += (target - smoothed.current) * step;
    const value = smoothed.current;
    const elapsed = state.clock.elapsedTime;

    if (stageRef.current) {
      stageRef.current.position.x = MathUtils.damp(stageRef.current.position.x, stageX, 3.5, delta);
      stageRef.current.position.y = 0.04 + Math.sin(elapsed * 0.7) * 0.06;
    }

    if (coinRef.current) {
      coinRef.current.rotation.y = -0.2 + value * Math.PI * 2;
      coinRef.current.rotation.x = 0.09 + Math.sin(value * Math.PI) * 0.14;
      coinRef.current.rotation.z = Math.sin(elapsed * 0.32) * 0.022;
      coinRef.current.position.y = Math.sin(elapsed * 0.85 + 0.6) * 0.055;
    }

    if (haloRef.current) {
      haloRef.current.rotation.z = elapsed * 0.045;
    }

    if (orbitRef.current) {
      orbitRef.current.rotation.z = -elapsed * 0.075;
    }

    if (glowRef.current) {
      const material = glowRef.current.material as { opacity?: number };
      if (typeof material.opacity === "number") {
        material.opacity = 0.22 + Math.sin(elapsed * 0.7) * 0.04;
      }
    }
  });

  return (
    <group ref={stageRef} position={[stageX, 0.04, 0]}>
      <mesh ref={glowRef} position={[0, 0, -1.4]}>
        <circleGeometry args={[3.5, 48]} />
        <meshBasicMaterial color="#0f5a3d" transparent opacity={0.22} depthWrite={false} />
      </mesh>

      <mesh ref={haloRef} position={[0, 0, -0.58]}>
        <torusGeometry args={[2.78, 0.012, 8, segments]} />
        <meshBasicMaterial color="#c6a15b" transparent opacity={0.34} toneMapped={false} />
      </mesh>

      <mesh ref={orbitRef} position={[0, 0, -0.92]} rotation={[0.12, 0.08, 0]}>
        <torusGeometry args={[3.18, 0.008, 6, segments]} />
        <meshBasicMaterial color="#e7d7b4" transparent opacity={0.16} toneMapped={false} />
      </mesh>

      <group ref={coinRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[2.02, 2.02, 0.3, faceSegments, 1, false]} />
          <meshStandardMaterial color="#b48c48" metalness={0.94} roughness={0.26} />
        </mesh>

        <mesh position={[0, 0, 0.16]}>
          <torusGeometry args={[2.0, 0.082, 16, segments]} />
          <meshStandardMaterial color="#dfbd78" metalness={0.95} roughness={0.22} />
        </mesh>

        <mesh position={[0, 0, -0.16]}>
          <torusGeometry args={[2.0, 0.082, 16, segments]} />
          <meshStandardMaterial color="#dfbd78" metalness={0.95} roughness={0.22} />
        </mesh>

        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[2.035, 0.045, 12, segments]} />
          <meshStandardMaterial color="#c09a54" metalness={0.96} roughness={0.3} />
        </mesh>

        <Suspense fallback={null}>
          <PortraitFace />
        </Suspense>

        <mesh position={[0, 0, 0.19]}>
          <torusGeometry args={[1.92, 0.048, 12, segments]} />
          <meshStandardMaterial color="#e6c685" metalness={0.93} roughness={0.2} />
        </mesh>

        <mesh position={[0, 0, -0.158]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[1.92, faceSegments]} />
          <meshStandardMaterial map={emblem} metalness={0.24} roughness={0.5} />
        </mesh>

        <mesh position={[0, 0, -0.19]}>
          <torusGeometry args={[1.92, 0.048, 12, segments]} />
          <meshStandardMaterial color="#e6c685" metalness={0.93} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

function QuaidLights({ stageX }: { stageX: number }) {
  return (
    <>
      <ambientLight intensity={0.68} color="#d8e7dd" />
      <directionalLight position={[4, 6, 7]} intensity={2.3} color="#fff0d2" />
      <directionalLight position={[-5, 2, -4]} intensity={1.2} color="#c6a15b" />
      <pointLight
        position={[stageX + 2.4, 1.5, 2.8]}
        intensity={20}
        color="#e2c07c"
        distance={18}
      />
      <pointLight
        position={[stageX - 2.8, -1.4, 1.8]}
        intensity={10}
        color="#3f8d6c"
        distance={16}
      />
    </>
  );
}

function QuaidWorld({ progress, quality }: QuaidSceneProps) {
  const viewport = useThree((state) => state.viewport);
  const config = SCENE_CONFIG[quality];
  const stageX = MathUtils.clamp(viewport.width * 0.17, 1.4, 2.4);

  return (
    <>
      <QuaidLights stageX={stageX} />
      <QuaidMedallion progress={progress} quality={quality} stageX={stageX} />
      <FloatingParticles
        count={config.journeyParticles}
        area={PARTICLE_AREA}
        center={PARTICLE_CENTER}
        size={0.05}
        opacity={0.48}
        speed={0.018}
      />
    </>
  );
}

export function QuaidScene({ progress, quality }: QuaidSceneProps) {
  return (
    <SceneCanvas
      quality={quality}
      camera={{ position: [0, 0.08, 10], fov: 38, near: 0.1, far: 60 }}
    >
      <QuaidWorld progress={progress} quality={quality} />
    </SceneCanvas>
  );
}
