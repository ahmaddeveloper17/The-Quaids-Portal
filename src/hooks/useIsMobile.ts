"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { MOBILE_QUERY } from "@/lib/performance";

export function useIsMobile(): boolean {
  return useMediaQuery(MOBILE_QUERY);
}
