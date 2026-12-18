"use client";

import { useSyncExternalStore } from "react";

import {
  COARSE_POINTER_QUERY,
  REDUCED_MOTION_QUERY,
  detectSceneTier,
  type SceneTier,
} from "@/lib/performance";

function subscribe(onStoreChange: () => void) {
  const queries = [
    window.matchMedia(REDUCED_MOTION_QUERY),
    window.matchMedia(COARSE_POINTER_QUERY),
  ];

  for (const query of queries) {
    query.addEventListener("change", onStoreChange);
  }

  window.addEventListener("resize", onStoreChange);
  window.addEventListener("orientationchange", onStoreChange);

  return () => {
    for (const query of queries) {
      query.removeEventListener("change", onStoreChange);
    }

    window.removeEventListener("resize", onStoreChange);
    window.removeEventListener("orientationchange", onStoreChange);
  };
}

function getServerSnapshot(): SceneTier {
  return "low";
}

export function useSceneTier(): SceneTier {
  return useSyncExternalStore(subscribe, detectSceneTier, getServerSnapshot);
}
