"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { DoubleSide, SRGBColorSpace, CanvasTexture, type ShaderMaterial } from "three";

import { SCENE_CONFIG, type SceneTier } from "@/lib/performance";

type FlagSceneProps = {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  quality?: SceneTier;
  opacity?: number;
};

const DESIGN_WIDTH = 900;
const DESIGN_HEIGHT = 600;

function createFlagTexture([textureWidth, textureHeight]: [number, number]): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = textureWidth;
  canvas.height = textureHeight;
  const context = canvas.getContext("2d");

  if (!context) {
    const fallback = new CanvasTexture(canvas);
    fallback.colorSpace = SRGBColorSpace;
    return fallback;
  }

  context.scale(textureWidth / DESIGN_WIDTH, textureHeight / DESIGN_HEIGHT);

  const width = DESIGN_WIDTH;
  const height = DESIGN_HEIGHT;
  const white = "#f6f2e8";
  const green = "#01411c";
  const stripe = width / 4;

  context.fillStyle = green;
  context.fillRect(0, 0, width, height);
  context.fillStyle = white;
  context.fillRect(0, 0, stripe, height);

  const fieldCenterX = stripe + (width - stripe) / 2;
  const centerY = height / 2;

  context.save();
  context.translate(fieldCenterX, centerY);
  context.rotate(-0.2);

  context.fillStyle = white;
  context.beginPath();
  context.arc(-28, 0, 148, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = green;
  context.beginPath();
  context.arc(12, -22, 124, 0, Math.PI * 2);
  context.fill();

  const starX = 82;
  const starY = -96;
  const outerRadius = 46;
  const innerRadius = 19;

  context.fillStyle = white;
  context.beginPath();

  for (let index = 0; index < 10; index += 1) {
    const radius = index % 2 === 0 ? outerRadius : innerRadius;
    const angle = -Math.PI / 2 + (index * Math.PI) / 5 + 0.12;
    const x = starX + Math.cos(angle) * radius;
    const y = starY + Math.sin(angle) * radius;

    if (index === 0) {
      context.moveTo(x, y);
    } else {
      context.lineTo(x, y);
    }
  }

  context.closePath();
  context.fill();
  context.restore();

  const gradient = context.createLinearGradient(0, 0, width, 0);
  gradient.addColorStop(0, "rgba(0,0,0,0.16)");
  gradient.addColorStop(0.12, "rgba(0,0,0,0)");
  gradient.addColorStop(0.88, "rgba(0,0,0,0)");
  gradient.addColorStop(1, "rgba(0,0,0,0.12)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vShade;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float stretch = pow(smoothstep(0.0, 1.0, uv.x), 1.35);
    float primary = sin(pos.x * 2.15 + uTime * 1.55) * 0.1;
    float secondary = sin(pos.y * 3.4 - uTime * 0.95) * 0.022;

    pos.z += primary * stretch;
    pos.y += secondary * stretch;

    vShade = 0.86 + 0.14 * sin(pos.x * 2.15 + uTime * 1.55 - 0.7) * stretch;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vShade;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    gl_FragColor = vec4(tex.rgb * vShade, uOpacity);
  }
`;

export function FlagScene({
  position = [0, 0, 0],
  rotation = [0, -0.28, 0.03],
  scale = 1,
  quality = "high",
  opacity = 1,
}: FlagSceneProps) {
  const config = SCENE_CONFIG[quality];
  const [textureWidth, textureHeight] = config.flagTexture;
  const texture = useMemo(
    () => createFlagTexture([textureWidth, textureHeight]),
    [textureWidth, textureHeight],
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  const materialRef = useRef<ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uMap: { value: texture },
      uTime: { value: 0 },
      uOpacity: { value: opacity },
    }),
    [opacity, texture],
  );

  useFrame((state) => {
    const material = materialRef.current;
    const timeUniform = material?.uniforms.uTime;

    if (timeUniform) {
      timeUniform.value = state.clock.elapsedTime;
    }
  });

  const width = 3;
  const height = 2;
  const [segmentsX, segmentsY] = config.flagSegments;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[width, height, segmentsX, segmentsY]} />
        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          side={DoubleSide}
          transparent={opacity < 1}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[-width / 2 - 0.055, 0.05, 0]}>
        <cylinderGeometry args={[0.026, 0.03, height + 1.7, 10]} />
        <meshStandardMaterial color="#b8934f" metalness={0.85} roughness={0.32} />
      </mesh>

      <mesh position={[-width / 2 - 0.055, height / 2 + 0.9, 0]}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial color="#e2c07c" metalness={0.9} roughness={0.22} />
      </mesh>
    </group>
  );
}
