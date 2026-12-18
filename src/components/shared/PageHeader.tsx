import Link from "next/link";

import { Container } from "@/components/shared/Container";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  index: string;
  className?: string;
};

export function PageHeader({ eyebrow, title, description, index, className }: PageHeaderProps) {
  return (
    <header
      className={cn(
        "relative isolate overflow-hidden bg-deep-green pt-36 pb-20 text-ivory md:pt-44 md:pb-28",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(198,161,91,0.14),_transparent_55%),linear-gradient(180deg,_#061a13_0%,_#09251b_100%)]"
      />
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-editorial-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] opacity-70" />
      </div>

      <Container size="wide">
        <div className="flex items-end justify-between gap-12">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-kicker font-medium text-gold uppercase">
              <span aria-hidden className="h-px w-8 bg-gold/70" />
              {eyebrow}
            </p>
            <h1 className="mt-6 font-display text-h1 text-ivory uppercase">{title}</h1>
            <p className="mt-6 max-w-2xl text-lead text-ivory/70">{description}</p>
          </div>
          <span
            aria-hidden
            className="hidden shrink-0 font-display text-[10rem] leading-none text-gold/10 select-none lg:block wide:text-[12rem]"
          >
            {index}
          </span>
        </div>

        <nav aria-label="Breadcrumb" className="mt-12 border-t border-gold/15 pt-5">
          <ol className="flex flex-wrap items-center gap-3 text-[0.6875rem] tracking-[0.2em] text-ivory/50 uppercase">
            <li>
              <Link href="/" className="transition-colors hover:text-gold">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ivory/80">
              {title}
            </li>
          </ol>
        </nav>
      </Container>
    </header>
  );
}
