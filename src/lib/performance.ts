export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const MOBILE_QUERY = "(max-width: 767px)";
export const DESKTOP_QUERY = "(min-width: 1024px)";
export const COARSE_POINTER_QUERY = "(pointer: coarse)";

export type SceneTier = "high" | "medium" | "low";

type SceneConfig = {
  dpr: [number, number];
  antialias: boolean;
  heroParticles: number;
  journeyParticles: number;
  flag: boolean;
  flagSegments: [number, number];
  flagTexture: [number, number];
  ringSegments: number;
  archCurveSegments: number;
};

export const SCENE_CONFIG: Record<SceneTier, SceneConfig> = {
  high: {
    dpr: [1, 1.75],
    antialias: true,
    heroParticles: 110,
    journeyParticles: 70,
    flag: true,
    flagSegments: [48, 22],
    flagTexture: [768, 512],
    ringSegments: 96,
    archCurveSegments: 24,
  },
  medium: {
    dpr: [1, 1.4],
    antialias: false,
    heroParticles: 56,
    journeyParticles: 40,
    flag: false,
    flagSegments: [30, 14],
    flagTexture: [512, 342],
    ringSegments: 64,
    archCurveSegments: 16,
  },
  low: {
    dpr: [1, 1],
    antialias: false,
    heroParticles: 0,
    journeyParticles: 0,
    flag: false,
    flagSegments: [24, 12],
    flagTexture: [384, 256],
    ringSegments: 48,
    archCurveSegments: 12,
  },
};

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

export function detectSceneTier(): SceneTier {
  if (typeof window === "undefined") {
    return "low";
  }

  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
  const coarsePointer = window.matchMedia(COARSE_POINTER_QUERY).matches;
  const navigatorWithHints = navigator as NavigatorWithHints;
  const deviceMemory = navigatorWithHints.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  const saveData = navigatorWithHints.connection?.saveData === true;
  const shortSide = Math.min(window.screen.width, window.screen.height);

  if (reducedMotion || saveData || deviceMemory <= 2 || cores <= 2) {
    return "low";
  }

  if (coarsePointer && shortSide < 768) {
    return "low";
  }

  if (window.innerWidth < 1024) {
    return "medium";
  }

  if (deviceMemory <= 4 || cores <= 4 || coarsePointer) {
    return "medium";
  }

  return "high";
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}
