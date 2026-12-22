import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { TimelineExplorer } from "@/components/timeline/TimelineExplorer";
import { Container } from "@/components/shared/Container";
import { PageCTA } from "@/components/shared/PageCTA";
import { PageHeader } from "@/components/shared/PageHeader";
import { FULL_TIMELINE_EVENTS } from "@/content/full-timeline";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("timeline");

export default function TimelinePage() {
  return (
    <>
      <PageHeader
        eyebrow="Chronology"
        title="Historical Timeline"
        description={PAGE_METADATA.timeline.description}
        index="II"
      />

      <section
        aria-labelledby="timeline-explorer-title"
        className="section-light bg-ivory py-[var(--section-y)] text-charcoal"
      >
        <Container size="wide">
          <AnimatedSection className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-kicker font-medium text-gold-muted uppercase">
                <span aria-hidden className="h-px w-8 bg-gold-muted/60" />
                {FULL_TIMELINE_EVENTS.length} Dated Milestones
              </p>
              <h2 id="timeline-explorer-title" className="mt-5 font-display text-h2 text-charcoal">
                <RevealText text="A life measured in moments." />
              </h2>
              <p className="mt-5 max-w-xl text-base leading-[1.85] text-charcoal/70">
                Select a year to follow the record from Jinnah&apos;s birth in Karachi to the first
                months of Pakistan. Each entry includes its date, historical context, related
                milestones, and source references.
              </p>
            </div>
            <p className="max-w-xs border-l border-gold-muted/40 pl-5 text-xs leading-relaxed text-charcoal/65">
              Dates follow the sources listed with each milestone. Where the record is uncertain or
              disputed, the note is included in the entry.
            </p>
          </AnimatedSection>

          <div className="mt-12">
            <TimelineExplorer />
          </div>
        </Container>
      </section>

      <PageCTA
        eyebrow="Read in Context"
        title="A chronology is only the skeleton of a life."
        description="The biography supplies the narrative, and the Pakistan Movement page explains how the League's constitutional campaign became a demand for independence."
        links={[
          { href: "/biography", label: "Read the biography", primary: true },
          { href: "/pakistan-movement", label: "Explore the movement" },
        ]}
      />
    </>
  );
}
