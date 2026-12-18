import Link from "next/link";

import { Container } from "@/components/shared/Container";

type ArchiveNoticeProps = {
  title: string;
  description: string;
  showSourcesLink?: boolean;
};

export function ArchiveNotice({ title, description, showSourcesLink = true }: ArchiveNoticeProps) {
  return (
    <section className="section-light bg-ivory py-[var(--section-y)] text-charcoal">
      <Container size="content">
        <div className="border-l-2 border-gold pl-6 md:pl-8">
          <p className="text-kicker font-medium text-gold-muted uppercase">Curatorial Note</p>
          <h2 className="mt-4 font-display text-h3 text-charcoal">{title}</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/70">{description}</p>
          <p className="mt-6 text-sm text-charcoal/60">
            In the meantime, explore{" "}
            <Link
              href="/"
              className="font-medium text-pakistan-green underline decoration-pakistan-green/30 underline-offset-4 transition-colors hover:decoration-pakistan-green"
            >
              the homepage
            </Link>
            {showSourcesLink ? (
              <>
                {" "}
                or review{" "}
                <Link
                  href="/sources"
                  className="font-medium text-pakistan-green underline decoration-pakistan-green/30 underline-offset-4 transition-colors hover:decoration-pakistan-green"
                >
                  the sources registry
                </Link>
              </>
            ) : null}
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
