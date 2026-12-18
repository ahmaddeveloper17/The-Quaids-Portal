import { ArrowLeft } from "lucide-react";

import { ButtonLink } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-emerald text-ivory">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,_rgba(198,161,91,0.14),_transparent_55%),linear-gradient(180deg,_#061a13_0%,_#09251b_100%)]"
      />
      <div
        aria-hidden
        className="bg-editorial-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] opacity-70"
      />

      <Container size="narrow" className="relative py-32 text-center">
        <p className="text-kicker font-medium text-gold uppercase">404 · Off the Record</p>
        <p
          aria-hidden
          className="mt-6 font-display text-[clamp(6rem,18vw,11rem)] leading-none text-gold/15"
        >
          404
        </p>
        <h1 className="mt-2 font-display text-h1 text-ivory">
          This page has passed out of the archive.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lead text-ivory/70">
          The address you requested could not be found. Return to the beginning, or continue
          exploring the historical record.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href="/" size="lg">
            <ArrowLeft aria-hidden className="size-4" strokeWidth={1.75} />
            Return Home
          </ButtonLink>
          <ButtonLink href="/sources" variant="secondary" size="lg">
            Browse Sources
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
