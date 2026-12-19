"use client";

import { useId } from "react";

import { cn } from "@/lib/utils";

type PakistanFlagDiscProps = {
  className?: string;
};

type PakistanFlagRingProps = PakistanFlagDiscProps & {
  outerRadius?: number;
  innerRadius?: number;
};

export function PakistanFlagDisc({ className }: PakistanFlagDiscProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipId = `flag-disc-clip-${id}`;
  const sheenId = `flag-disc-sheen-${id}`;

  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 200 200"
      className={cn("block size-full", className)}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="100" cy="100" r="96" />
        </clipPath>
        <radialGradient id={sheenId} cx="30%" cy="18%" r="88%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.26" />
          <stop offset="38%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="72%" stopColor="#000000" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.42" />
        </radialGradient>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect width="200" height="200" fill="#01411c" />
        <rect width="50" height="200" fill="#f3efe5" />
        <g fill="#f3efe5" fillRule="evenodd" transform="translate(24.74 33.333) scale(0.260417)">
          <path d="m403.7 225.4-31.2-6.6-16.4 27.3-3.4-31.6-31-7.2 29-13-2.7-31.7 21.4 23.6 29.3-12.4-15.9 27.6 21 24z" />
          <path d="M415.4 306a121 121 0 0 1-161.3 59.4 122 122 0 0 1-59.5-162.1A119 119 0 0 1 266 139a156 156 0 0 0-11.8 10.9A112.3 112.3 0 0 0 415.5 306z" />
        </g>
        <rect width="200" height="200" fill={`url(#${sheenId})`} />
      </g>

      <circle
        cx="100"
        cy="100"
        r="96"
        fill="none"
        stroke="#c6a15b"
        strokeOpacity="0.6"
        strokeWidth="2"
      />
      <circle
        cx="100"
        cy="100"
        r="91.5"
        fill="none"
        stroke="#f3efe5"
        strokeOpacity="0.14"
        strokeWidth="0.75"
      />
    </svg>
  );
}

export function PakistanFlagRing({
  className,
  outerRadius = 83,
  innerRadius = 69,
}: PakistanFlagRingProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const maskId = `flag-ring-mask-${id}`;
  const shadeId = `flag-ring-shade-${id}`;
  const bandRadius = (outerRadius + innerRadius) / 2;
  const emblemScale = ((outerRadius - innerRadius) * 0.84) / 58.96;
  const emblemScaleTotal = emblemScale * 0.260417;
  const emblemX = 100 + emblemScale * (24.74 - 104.17);
  const emblemY = 100 - bandRadius + emblemScale * (33.333 - 99.02);
  const emblemTransform = `translate(${emblemX.toFixed(3)} ${emblemY.toFixed(3)}) scale(${emblemScaleTotal.toFixed(6)})`;

  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 200 200"
      className={cn("block size-full", className)}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <circle cx="100" cy="100" r={outerRadius} fill="#ffffff" />
          <circle cx="100" cy="100" r={innerRadius} fill="#000000" />
        </mask>
        <radialGradient id={shadeId} cx="35%" cy="18%" r="90%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="44%" stopColor="#ffffff" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.32" />
        </radialGradient>
      </defs>

      <g mask={`url(#${maskId})`}>
        <rect width="200" height="200" fill="#01411c" />
        <rect width="50" height="200" fill="#f3efe5" />
        <g fill="#f3efe5" fillRule="evenodd" transform={emblemTransform}>
          <path d="m403.7 225.4-31.2-6.6-16.4 27.3-3.4-31.6-31-7.2 29-13-2.7-31.7 21.4 23.6 29.3-12.4-15.9 27.6 21 24z" />
          <path d="M415.4 306a121 121 0 0 1-161.3 59.4 122 122 0 0 1-59.5-162.1A119 119 0 0 1 266 139a156 156 0 0 0-11.8 10.9A112.3 112.3 0 0 0 415.5 306z" />
        </g>
        <rect width="200" height="200" fill={`url(#${shadeId})`} />
      </g>

      <circle
        cx="100"
        cy="100"
        r={outerRadius - 0.5}
        fill="none"
        stroke="#c6a15b"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <circle
        cx="100"
        cy="100"
        r={innerRadius + 0.5}
        fill="none"
        stroke="#c6a15b"
        strokeOpacity="0.35"
        strokeWidth="0.75"
      />
    </svg>
  );
}
