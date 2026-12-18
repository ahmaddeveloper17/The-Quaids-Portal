import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  theme?: "onDark" | "onLight";
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
};

const headingSizeClasses = {
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
} as const;

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "onDark",
  as: Heading = "h2",
  id,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isOnDark = theme === "onDark";

  return (
    <div className={cn("max-w-3xl", isCentered && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "flex items-center gap-3 text-kicker font-medium uppercase",
            isOnDark ? "text-gold" : "text-gold-muted",
            isCentered && "justify-center",
          )}
        >
          <span aria-hidden className="h-px w-8 bg-current opacity-60" />
          {eyebrow}
        </p>
      ) : null}
      <Heading
        id={id}
        className={cn(
          "font-display",
          headingSizeClasses[Heading],
          eyebrow && "mt-5",
          isOnDark ? "text-ivory" : "text-charcoal",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            "mt-6 text-lead",
            isOnDark ? "text-ivory/70" : "text-charcoal/70",
            isCentered && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
