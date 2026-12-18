import type { ElementType, HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ContainerSize = "narrow" | "content" | "wide" | "full";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  size?: ContainerSize;
};

const sizeClasses: Record<ContainerSize, string> = {
  narrow: "max-w-narrow",
  content: "max-w-content",
  wide: "max-w-wide",
  full: "max-w-none",
};

export function Container({
  as: Component = "div",
  size = "wide",
  className,
  children,
  ...rest
}: ContainerProps) {
  return (
    <Component
      className={cn("mx-auto w-full px-[var(--gutter)]", sizeClasses[size], className)}
      {...rest}
    >
      {children}
    </Component>
  );
}
