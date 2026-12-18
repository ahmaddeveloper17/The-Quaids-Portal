"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { MathUtils, type Mesh, type PointLight } from "three";

import { SCENE_CONFIG, type SceneTier } from "@/lib/performance";

import { FlagScene } from "./FlagScene";
import { FloatingParticles } from "./FloatingParticles";
import { SceneCanvas } from "./SceneCanvas";

type HeroSceneProps = {
  quality: SceneTier;
};

function HeroCamera({ parallax }: { parallax: boolean }) {
  const scrollFactor = useRef(0);

  useEffect(() => {
    const update = () => {
      scrollFactor.current = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useFrame((state, delta) => {
    const { camera, pointer } = state;
    const targetX = parallax ? pointer.x * 0.3 : 0;
    const targetY = (parallax ? pointer.y * 0.18 : 0) + scrollFactor.current * 0.3;

    camera.position.x = MathUtils.damp(camera.position.x, targetX, 2.2, delta);
    camera.position.y = MathUtils.damp(camera.position.y, targetY, 2.2, delta);
    camera.lookAt(0, 0.15, 0);
  });

  return null;
}

function HeroRings({ segments }: { segments: number }) {
  const outerRef = useRef<Mesh>(null);
  const innerRef = useRef<Mesh>(null);

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;

    if (outerRef.current) {
      outerRef.current.rotation.z = elapsed * 0.018;
    }

    if (innerRef.current) {
      innerRef.current.rotation.z = -elapsed * 0.026;
    }
  });

  return (
    <group position={[1.9, 0.15, -4.2]}>
      <mesh ref={outerRef}>
        <torusGeometry args={[2.6, 0.012, 8, segments]} />
        <meshBasicMaterial color="#c6a15b" transparent opacity={0.32} toneMapped={false} />
      </mesh>
      <mesh ref={innerRef} rotation={[0, 0, 0.4]}>
        <torusGeometry args={[3.15, 0.008, 6, segments]} />
        <meshBasicMaterial color="#e7d7b4" transparent opacity={0.16} toneMapped={false} />
      </mesh>
      <mesh rotation={[0.2, 0.3, 0]}>
        <torusGeometry args={[3.65, 0.006, 6, segments]} />
        <meshBasicMaterial color="#c6a15b" transparent opacity={0.1} toneMapped={false} />
      </mesh>
    </group>
  );
}

function HeroLights() {
  const lightRef = useRef<PointLight>(null);

  useFrame((state) => {
    if (lightRef.current) {
      lightRef.current.intensity = 16 + Math.sin(state.clock.elapsedTime * 0.9) * 3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.75} color="#d9e7df" />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#ffe6bf" />
      <pointLight
        ref={lightRef}
        position={[2.4, 1.4, 1.5]}
        intensity={16}
        color="#c6a15b"
        distance={16}
      />
    </>
  );
}

export function HeroScene({ quality }: HeroSceneProps) {
  const config = SCENE_CONFIG[quality];

  return (
    <SceneCanvas quality={quality} camera={{ position: [0, 0, 7.4], fov: 38, near: 0.1, far: 60 }}>
      <HeroLights />
      <HeroCamera parallax />
      <HeroRings segments={config.ringSegments} />
      {config.flag ? (
        <FlagScene
          position={[2.6, 1.85, -2.2]}
          rotation={[0.02, -0.36, 0.03]}
          scale={1}
          quality={quality}
        />
      ) : null}
      <FloatingParticles
        count={config.heroParticles}
        area={[12, 8, 5]}
        center={[0.6, 0.3, -1.5]}
        size={0.045}
        opacity={0.55}
      />
    </SceneCanvas>
  );
}
