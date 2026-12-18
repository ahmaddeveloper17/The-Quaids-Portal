import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionKickerProps = {
  children: ReactNode;
  theme?: "onDark" | "onLight";
  align?: "left" | "center";
  className?: string;
};

export function SectionKicker({
  children,
  theme = "onDark",
  align = "left",
  className,
}: SectionKickerProps) {
  const isOnDark = theme === "onDark";
  const ruleClassName = cn(
    "mt-[0.65em] h-px w-8 shrink-0",
    isOnDark ? "bg-gold/60" : "bg-gold-muted/60",
  );

  return (
    <p
      className={cn(
        "flex items-start gap-3 text-kicker font-medium uppercase",
        align === "center" && "justify-center text-center",
        isOnDark ? "text-gold" : "text-gold-muted",
        className,
      )}
    >
      <span aria-hidden className={ruleClassName} />
      <span className="min-w-0">{children}</span>
      {align === "center" ? <span aria-hidden className={ruleClassName} /> : null}
    </p>
  );
}
