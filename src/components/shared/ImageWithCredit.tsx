import Image, { type ImageProps } from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ImageWithCreditProps = Omit<ImageProps, "alt"> & {
  alt: string;
  caption?: ReactNode;
  credit?: string;
  creditUrl?: string;
  containerClassName?: string;
};

export function ImageWithCredit({
  alt,
  caption,
  credit,
  creditUrl,
  containerClassName,
  className,
  ...imageProps
}: ImageWithCreditProps) {
  const hasCaption = Boolean(caption || credit);

  return (
    <figure className={cn("group", containerClassName)}>
      <Image alt={alt} className={cn("w-full", className)} {...imageProps} />
      {hasCaption ? (
        <figcaption className="mt-3 flex flex-col gap-1 text-[0.6875rem] leading-relaxed text-current sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-5 sm:gap-y-1">
          {caption ? <span className="min-w-0 sm:flex-1">{caption}</span> : null}
          {credit ? (
            <span className="min-w-0 tracking-[0.1em] break-words uppercase sm:max-w-[62%] sm:text-right">
              {creditUrl ? (
                <a
                  href={creditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 transition-colors hover:text-gold"
                >
                  {credit}
                </a>
              ) : (
                credit
              )}
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
