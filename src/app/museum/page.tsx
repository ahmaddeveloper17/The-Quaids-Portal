import { ArchiveNotice } from "@/components/shared/ArchiveNotice";
import { PageHeader } from "@/components/shared/PageHeader";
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
      <ArchiveNotice
        title="The digital galleries are being curated."
        description="Photographs, letters, newspapers, maps, and documents are being selected with full provenance and image credits. Only authentic, legally usable materials will be exhibited."
      />
    </>
  );
}
