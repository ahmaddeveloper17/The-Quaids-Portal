import "maplibre-gl/dist/maplibre-gl.css";

import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { HistoricalMap } from "@/components/map/HistoricalMap";
import { Container } from "@/components/shared/Container";
import { PageCTA } from "@/components/shared/PageCTA";
import { PageHeader } from "@/components/shared/PageHeader";
import { HISTORICAL_PLACES } from "@/content/places";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("interactive-map");

export default function InteractiveMapPage() {
  return (
    <>
      <PageHeader
        eyebrow="Geography"
        title="Interactive Map"
        description={PAGE_METADATA["interactive-map"].description}
        index="VII"
      />

      <section
        aria-labelledby="historical-map-title"
        className="relative isolate overflow-hidden bg-deep-green py-[var(--section-y)] text-ivory"
      >
        <Container size="wide">
          <AnimatedSection className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-kicker font-medium text-gold uppercase">
                <span aria-hidden className="h-px w-8 bg-gold/60" />
                {HISTORICAL_PLACES.length} Locations
              </p>
              <h2 id="historical-map-title" className="mt-5 font-display text-h2 text-ivory">
                <RevealText text="A life mapped across the subcontinent." />
              </h2>
              <p className="mt-5 max-w-xl text-base leading-[1.85] text-ivory/75">
                Karachi, Bombay, London, Lahore, Delhi, Lucknow, Dhaka, Patna, and Simla each hold a
                different part of the record. Select a marker or a place name to read its connection
                to Jinnah&apos;s life and the Pakistan Movement.
              </p>
            </div>
            <p className="max-w-xs border-l border-gold/30 pl-5 text-xs leading-relaxed text-ivory/65">
              The base map is provided by OpenStreetMap. Historical boundaries and political
              geography changed repeatedly; the map is an orientation tool, not a reconstruction of
              any single period.
            </p>
          </AnimatedSection>

          <div className="mt-12">
            <HistoricalMap />
          </div>

          <AnimatedSection className="mt-10 border-t border-gold/15 pt-6">
            <p className="max-w-3xl text-xs leading-relaxed text-ivory/60">
              Marker positions indicate modern city locations for orientation. Descriptions are
              drawn from the sources listed for each place. The map does not claim to show precise
              historical boundaries or travel routes.
            </p>
          </AnimatedSection>
        </Container>
      </section>

      <PageCTA
        eyebrow="Follow the Record"
        title="Place is one way into a life. Time is another."
        description="The timeline connects these locations to dated milestones, while the biography supplies the longer narrative across Jinnah's public career."
        links={[
          { href: "/timeline", label: "Open the timeline", primary: true },
          { href: "/biography", label: "Read the biography" },
        ]}
      />
    </>
  );
}
