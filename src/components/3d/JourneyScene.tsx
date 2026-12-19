"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { ExtrudeGeometry, MathUtils, MeshLambertMaterial, Shape, type Mesh } from "three";

import { SCENE_CONFIG, type SceneTier } from "@/lib/performance";

import { FloatingParticles } from "./FloatingParticles";
import { SceneCanvas } from "./SceneCanvas";

type JourneySceneProps = {
  progress: { current: number };
  quality: SceneTier;
  invalidateRef?: RefObject<(() => void) | null>;
};

type Pose = {
  position: [number, number, number];
  lookAt: [number, number, number];
};

const POSES: Pose[] = [
  { position: [0, 0.45, 7.6], lookAt: [0, 0.35, 0] },
  { position: [-0.9, 0.7, 6.4], lookAt: [0.25, 0.55, -1] },
  { position: [0.85, 0.35, 5.3], lookAt: [-0.2, 0.5, -2] },
  { position: [-0.65, 0.95, 4.4], lookAt: [0.3, 0.85, -3] },
  { position: [0, 0.7, 3.4], lookAt: [0, 1.2, -5] },
];

const PARTICLE_AREA: [number, number, number] = [10, 7, 10];
const PARTICLE_CENTER: [number, number, number] = [0, 0.4, -5];

function createArchGeometry(curveSegments: number) {
  const outerWidth = 4.6;
  const spring = 3.15;
  const apex = 6.3;
  const thickness = 0.18;
  const half = outerWidth / 2;
  const innerHalf = half - thickness;
  const innerApex = apex - thickness * 1.9;

  const shape = new Shape();
  shape.moveTo(-half, 0);
  shape.lineTo(-half, spring);
  shape.quadraticCurveTo(-half * 0.78, apex * 0.85, 0, apex);
  shape.quadraticCurveTo(half * 0.78, apex * 0.85, half, spring);
  shape.lineTo(half, 0);
  shape.lineTo(innerHalf, 0);
  shape.lineTo(innerHalf, spring);
  shape.quadraticCurveTo(innerHalf * 0.78, innerApex * 0.86, 0, innerApex);
  shape.quadraticCurveTo(-innerHalf * 0.78, innerApex * 0.86, -innerHalf, spring);
  shape.lineTo(-innerHalf, 0);
  shape.closePath();

  return new ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelSize: 0.015,
    bevelThickness: 0.015,
    bevelSegments: 1,
    curveSegments,
  });
}

function StoryCamera({
  progress,
  responsive,
}: {
  progress: { current: number };
  responsive: boolean;
}) {
  const smoothed = useRef(0);
  const invalidate = useThree((state) => state.invalidate);

  useFrame((state, delta) => {
    const target = MathUtils.clamp(progress.current, 0, 1);
    const lambda = responsive ? 4.4 : 3.2;
    const step = 1 - Math.exp(-lambda * Math.min(delta, 0.1));
    smoothed.current += (target - smoothed.current) * step;

    const scaled = smoothed.current * (POSES.length - 1);
    const index = Math.min(Math.floor(scaled), POSES.length - 2);
    const fraction = scaled - index;
    const eased = fraction * fraction * (3 - 2 * fraction);
    const from = POSES[index] ?? POSES[0];
    const to = POSES[index + 1] ?? POSES[POSES.length - 1];

    if (!from || !to) {
      return;
    }

    state.camera.position.set(
      MathUtils.lerp(from.position[0], to.position[0], eased),
      MathUtils.lerp(from.position[1], to.position[1], eased),
      MathUtils.lerp(from.position[2], to.position[2], eased),
    );

    state.camera.lookAt(
      MathUtils.lerp(from.lookAt[0], to.lookAt[0], eased),
      MathUtils.lerp(from.lookAt[1], to.lookAt[1], eased),
      MathUtils.lerp(from.lookAt[2], to.lookAt[2], eased),
    );

    if (Math.abs(target - smoothed.current) > 0.0004) {
      invalidate();
    }
  });

  return null;
}

function StoryArch({
  geometry,
  material,
  position,
  rotation,
  scale,
}: {
  geometry: ExtrudeGeometry;
  material: MeshLambertMaterial;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
}) {
  return (
    <mesh
      geometry={geometry}
      material={material}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
}

function StoryEnvironment({
  geometry,
  material,
  ringSegments,
}: {
  geometry: ExtrudeGeometry;
  material: MeshLambertMaterial;
  ringSegments: number;
}) {
  const ringRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <group>
      <StoryArch
        geometry={geometry}
        material={material}
        position={[0.3, -4.5, -3]}
        rotation={[0, -0.04, 0]}
        scale={1.05}
      />
      <StoryArch
        geometry={geometry}
        material={material}
        position={[-1.9, -6.5, -7.5]}
        rotation={[0, 0.16, 0]}
        scale={1.35}
      />
      <StoryArch
        geometry={geometry}
        material={material}
        position={[2, -8.5, -12]}
        rotation={[0, -0.22, 0]}
        scale={1.65}
      />
      <StoryArch
        geometry={geometry}
        material={material}
        position={[-1.4, -10.5, -17]}
        rotation={[0, 0.28, 0]}
        scale={1.95}
      />

      <mesh ref={ringRef} position={[0, 0.2, -6.5]}>
        <torusGeometry args={[2.3, 0.014, 8, ringSegments]} />
        <meshBasicMaterial color="#c6a15b" transparent opacity={0.34} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.2, -6.5]} rotation={[0.1, 0, 0.3]}>
        <torusGeometry args={[3.1, 0.008, 6, ringSegments]} />
        <meshBasicMaterial color="#e7d7b4" transparent opacity={0.16} toneMapped={false} />
      </mesh>
    </group>
  );
}

function StoryLights() {
  return (
    <>
      <ambientLight intensity={0.72} color="#cfe3d8" />
      <directionalLight position={[2, 5, -4]} intensity={2.2} color="#ffe4b7" />
      <pointLight position={[0, 2.2, -4]} intensity={20} color="#c6a15b" distance={18} />
    </>
  );
}

export function JourneyScene({ progress, quality, invalidateRef }: JourneySceneProps) {
  const config = SCENE_CONFIG[quality];
  const archGeometry = useMemo(
    () => createArchGeometry(config.archCurveSegments),
    [config.archCurveSegments],
  );
  const archMaterial = useMemo(
    () =>
      new MeshLambertMaterial({
        color: "#104234",
        emissive: "#072018",
        emissiveIntensity: 0.7,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      archGeometry.dispose();
      archMaterial.dispose();
    };
  }, [archGeometry, archMaterial]);

  return (
    <SceneCanvas
      quality={quality}
      renderMode="demand"
      invalidateRef={invalidateRef}
      camera={{ position: [0, 0.45, 7.6], fov: 45, near: 0.1, far: 70 }}
    >
      <StoryLights />
      <StoryCamera progress={progress} responsive={quality === "medium"} />
      <StoryEnvironment
        geometry={archGeometry}
        material={archMaterial}
        ringSegments={config.ringSegments}
      />
      <FloatingParticles
        count={config.journeyParticles}
        area={PARTICLE_AREA}
        center={PARTICLE_CENTER}
        size={0.055}
        opacity={0.45}
        speed={0.02}
      />
    </SceneCanvas>
  );
}
