import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { IMAGE_CREDITS } from "@/content/image-credits";
import { SOURCES } from "@/content/sources";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("sources");

const TYPE_LABELS = {
  primary: "Primary records",
  secondary: "Secondary references",
  archive: "Archives and image sources",
} as const;

const TYPE_ORDER = ["primary", "secondary", "archive"] as const;

const STATUS_LABELS = {
  "verified-primary": "Verified primary",
  "verified-secondary": "Verified secondary",
  corroborated: "Corroborated",
  disputed: "Disputed",
  unverified: "Unverified",
} as const;

export default function SourcesPage() {
  const imageCredits = Object.entries(IMAGE_CREDITS);
  const primaryCount = SOURCES.filter((source) => source.type === "primary").length;
  const secondaryCount = SOURCES.filter((source) => source.type === "secondary").length;
  const archiveCount = SOURCES.filter((source) => source.type === "archive").length;

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Sources & Research Notes"
        description={PAGE_METADATA.sources.description}
        index="IX"
      />

      <section
        aria-labelledby="source-registry-title"
        className="section-light bg-ivory py-[var(--section-y)] text-charcoal"
      >
        <Container size="wide">
          <AnimatedSection className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-kicker font-medium text-gold-muted uppercase">
                <span aria-hidden className="h-px w-8 bg-gold-muted/60" />
                The Source Registry
              </p>
              <h2 id="source-registry-title" className="mt-5 font-display text-h2 text-charcoal">
                <RevealText text="Every claim should have a trail." />
              </h2>
              <p className="mt-5 max-w-xl text-base leading-[1.85] text-charcoal/70">
                THE LEGACY is built from published records, institutional collections, and openly
                licensed images. This page lists the references used across the site and the credits
                for every historical image.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-charcoal/15 pt-5 sm:gap-8 lg:border-t-0 lg:pt-0">
              <div>
                <dt className="text-[0.625rem] font-medium tracking-[0.14em] text-charcoal/55 uppercase">
                  Primary
                </dt>
                <dd className="mt-1 font-display text-3xl text-pakistan-green">{primaryCount}</dd>
              </div>
              <div>
                <dt className="text-[0.625rem] font-medium tracking-[0.14em] text-charcoal/55 uppercase">
                  Secondary
                </dt>
                <dd className="mt-1 font-display text-3xl text-pakistan-green">{secondaryCount}</dd>
              </div>
              <div>
                <dt className="text-[0.625rem] font-medium tracking-[0.14em] text-charcoal/55 uppercase">
                  Archives
                </dt>
                <dd className="mt-1 font-display text-3xl text-pakistan-green">{archiveCount}</dd>
              </div>
            </dl>
          </AnimatedSection>

          <div className="mt-14 space-y-14">
            {TYPE_ORDER.map((type) => {
              const sources = SOURCES.filter((source) => source.type === type);

              return (
                <section key={type} aria-labelledby={`sources-${type}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-charcoal/15 pb-4">
                    <h3
                      id={`sources-${type}`}
                      className="font-display text-2xl text-charcoal md:text-3xl"
                    >
                      {TYPE_LABELS[type]}
                    </h3>
                    <p className="text-[0.6875rem] tracking-[0.14em] text-charcoal/55 uppercase">
                      {sources.length} {sources.length === 1 ? "entry" : "entries"}
                    </p>
                  </div>

                  <ol className="mt-6 grid gap-4 md:grid-cols-2">
                    {sources.map((source) => (
                      <li
                        key={source.id}
                        id={source.id}
                        className="flex h-full flex-col border border-charcoal/10 bg-white/55 p-5 md:p-6"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-[0.625rem] font-medium tracking-[0.12em] uppercase">
                          <span className="border border-pakistan-green/25 px-2 py-1 text-pakistan-green">
                            {source.type}
                          </span>
                          <span className="border border-charcoal/15 px-2 py-1 text-charcoal/60">
                            {STATUS_LABELS[source.verificationStatus]}
                          </span>
                        </div>

                        <h4 className="mt-4 font-display text-lg leading-snug text-charcoal">
                          {source.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-charcoal/60">
                          {"author" in source && source.author ? `${source.author} · ` : ""}
                          {source.institution}
                        </p>

                        {source.notes ? (
                          <p className="mt-4 text-xs leading-[1.8] text-charcoal/65">
                            {source.notes}
                          </p>
                        ) : null}

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/10 pt-4">
                          <p className="text-[0.625rem] tracking-[0.08em] text-charcoal/45 uppercase">
                            Accessed {source.accessDate}
                          </p>
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[0.625rem] font-medium tracking-[0.12em] text-pakistan-green uppercase underline underline-offset-4 transition-colors hover:text-gold-muted"
                          >
                            Open source
                            <ArrowUpRight aria-hidden className="size-3" strokeWidth={1.75} />
                          </a>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              );
            })}
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="image-credits-title"
        className="relative isolate overflow-hidden bg-deep-green py-[var(--section-y)] text-ivory"
      >
        <Container size="wide">
          <AnimatedSection className="max-w-2xl">
            <p className="flex items-center gap-3 text-kicker font-medium text-gold uppercase">
              <span aria-hidden className="h-px w-8 bg-gold/60" />
              Image Credits
            </p>
            <h2 id="image-credits-title" className="mt-5 font-display text-h2 text-ivory">
              <RevealText text="The images behind the story." />
            </h2>
            <p className="mt-5 max-w-xl text-base leading-[1.85] text-ivory/70">
              Each historical image is credited to its source record with licence information and,
              where applicable, a note on the modifications made for the web.
            </p>
          </AnimatedSection>

          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {imageCredits.map(([key, credit]) => (
              <li key={key} id={`credit-${key}`} className="border border-gold/15 bg-[#0a1f18] p-5">
                <p className="text-[0.625rem] font-medium tracking-[0.12em] text-gold uppercase">
                  {credit.license}
                </p>
                <h3 className="mt-3 font-display text-lg leading-snug text-ivory">
                  {credit.sourceTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ivory/65">
                  {credit.author} · {credit.institution}
                </p>
                {"modifications" in credit && credit.modifications ? (
                  <p className="mt-3 text-xs leading-relaxed text-ivory/55">
                    {credit.modifications}
                  </p>
                ) : null}
                <a
                  href={credit.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.625rem] font-medium tracking-[0.12em] text-gold uppercase underline underline-offset-4 transition-colors hover:text-gold-light"
                >
                  View credit record
                  <ArrowUpRight aria-hidden className="size-3" strokeWidth={1.75} />
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-light bg-ivory py-[var(--section-y)] text-charcoal">
        <Container size="content">
          <AnimatedSection>
            <p className="flex items-center gap-3 text-kicker font-medium text-gold-muted uppercase">
              <span aria-hidden className="h-px w-8 bg-gold-muted/60" />
              Editorial Method
            </p>
            <h2 className="mt-5 font-display text-h2 text-charcoal">How the record is handled.</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              <div>
                <p className="text-kicker font-medium text-pakistan-green uppercase">01 · Verify</p>
                <p className="mt-3 text-sm leading-[1.85] text-charcoal/70">
                  Dates, quotations, and transcripts are checked against the institution or document
                  named in the source entry. Uncertain details are identified rather than smoothed
                  over.
                </p>
              </div>
              <div>
                <p className="text-kicker font-medium text-pakistan-green uppercase">
                  02 · Attribute
                </p>
                <p className="mt-3 text-sm leading-[1.85] text-charcoal/70">
                  Quotations and images carry their original source and licence. Editorial
                  explanations are separated from historical text.
                </p>
              </div>
              <div>
                <p className="text-kicker font-medium text-pakistan-green uppercase">03 · Revise</p>
                <p className="mt-3 text-sm leading-[1.85] text-charcoal/70">
                  The registry is a living document. Corrections and newly available records can be
                  added without changing the underlying citation trail.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-charcoal/10 pt-6">
              <Link
                href="/"
                className="inline-flex h-10 items-center justify-center bg-pakistan-green px-5 text-[0.6875rem] font-medium tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-deep-green"
              >
                Return home
              </Link>
              <Link
                href="/museum"
                className="inline-flex h-10 items-center justify-center border border-charcoal/20 px-5 text-[0.6875rem] font-medium tracking-[0.16em] text-charcoal uppercase transition-colors hover:border-pakistan-green hover:text-pakistan-green"
              >
                Visit the museum
              </Link>
            </div>
          </AnimatedSection>
        </Container>
      </section>
    </>
  );
}
