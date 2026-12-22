import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/shared/Container";

type CTALink = {
  href: string;
  label: string;
  primary?: boolean;
};

type PageCTAProps = {
  eyebrow?: string;
  title: string;
  description: string;
  links: ReadonlyArray<CTALink>;
};

export function PageCTA({ eyebrow, title, description, links }: PageCTAProps) {
  return (
    <section className="relative isolate overflow-hidden bg-deep-green py-20 text-ivory md:py-24">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_rgba(198,161,91,0.12),_transparent_62%)]"
      />
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-editorial-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)] opacity-40" />
      </div>
      <Container size="content" className="text-center">
        {eyebrow ? (
          <p className="flex items-center justify-center gap-3 text-kicker font-medium text-gold uppercase">
            <span aria-hidden className="h-px w-8 bg-gold/60" />
            {eyebrow}
            <span aria-hidden className="h-px w-8 bg-gold/60" />
          </p>
        ) : null}
        <h2 className="mx-auto mt-5 max-w-3xl font-display text-h2 text-ivory">{title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.85] text-ivory/70">
          {description}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.primary
                  ? "inline-flex h-11 items-center justify-center gap-2 bg-gold px-6 text-xs font-medium tracking-[0.16em] text-deep-green uppercase transition-colors hover:bg-gold-light"
                  : "inline-flex h-11 items-center justify-center gap-2 border border-gold/35 px-6 text-xs font-medium tracking-[0.16em] text-ivory uppercase transition-colors hover:border-gold hover:bg-gold/10"
              }
            >
              {link.label}
              <ArrowRight aria-hidden className="size-3.5" strokeWidth={1.75} />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
