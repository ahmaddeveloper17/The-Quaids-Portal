import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { MuseumGallery } from "@/components/museum/MuseumGallery";
import { Container } from "@/components/shared/Container";
import { PageCTA } from "@/components/shared/PageCTA";
import { PageHeader } from "@/components/shared/PageHeader";
import { MUSEUM_ARTIFACTS } from "@/content/museum";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("museum");

export default function MuseumPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Archive"
        title="Digital Museum"
        description={PAGE_METADATA.museum.description}
        index="VI"
      />

      <section
        aria-labelledby="museum-collection-title"
        className="relative isolate overflow-hidden bg-deep-green py-[var(--section-y)] text-ivory"
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(198,161,91,0.12),_transparent_55%)]"
        />
        <Container size="wide">
          <AnimatedSection className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-kicker font-medium text-gold uppercase">
                <span aria-hidden className="h-px w-8 bg-gold/60" />
                From the Collection · {MUSEUM_ARTIFACTS.length} Objects
              </p>
              <h2 id="museum-collection-title" className="mt-5 font-display text-h2 text-ivory">
                <RevealText text="Fragments of a nation's memory." />
              </h2>
              <p className="mt-5 max-w-xl text-base leading-[1.85] text-ivory/75">
                Photographs, newspapers, and maps from the age of the Pakistan Movement. Each object
                is catalogued with its date, holding institution, licence, and source references.
              </p>
            </div>
            <p className="max-w-xs border-l border-gold/30 pl-5 text-xs leading-relaxed text-ivory/65">
              This collection is deliberately small and source-led. Items are added only when their
              provenance and reuse terms can be documented.
            </p>
          </AnimatedSection>

          <div className="mt-12">
            <MuseumGallery />
          </div>

          <AnimatedSection className="mt-14 grid gap-6 border-t border-gold/15 pt-8 md:grid-cols-2">
            <div>
              <p className="text-kicker font-medium text-gold uppercase">Catalogue note</p>
              <p className="mt-3 max-w-xl text-sm leading-[1.85] text-ivory/70">
                Object descriptions are written from the source record and the visible content of
                each image. Where an exact date or photographer is unknown, the catalogue says so
                rather than supplying a guess.
              </p>
            </div>
            <div>
              <p className="text-kicker font-medium text-gold uppercase">Rights and reuse</p>
              <p className="mt-3 max-w-xl text-sm leading-[1.85] text-ivory/70">
                Licences differ by object. Public-domain images and openly licensed photographs are
                identified in the caption; users should consult the linked source record before
                reproducing any item.
              </p>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      <PageCTA
        eyebrow="Beyond the Object"
        title="Every image has a documentary trail."
        description="The sources page records the institutions, catalogues, and licences behind the collection, alongside the references used across the site."
        links={[
          { href: "/sources", label: "Review sources and credits", primary: true },
          { href: "/interactive-map", label: "Explore the historical map" },
        ]}
      />
    </>
  );
}
