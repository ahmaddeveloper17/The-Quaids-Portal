"use client";

import { usePathname } from "next/navigation";

import { LandingLoader } from "@/components/shared/LandingLoader";

export function HomeLandingLoader() {
  const pathname = usePathname();

  if (pathname !== "/") {
    return null;
  }

  return <LandingLoader />;
}
