import { ArchiveNotice } from "@/components/shared/ArchiveNotice";
import { PageHeader } from "@/components/shared/PageHeader";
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
      <ArchiveNotice
        title="The interactive timeline is being verified."
        description="Every milestone from 1876 to 1948 is being checked against primary documents and authoritative institutional sources before publication, including dates, historical context, related events, and references."
      />
    </>
  );
}
