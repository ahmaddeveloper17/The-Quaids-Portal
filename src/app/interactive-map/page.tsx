import { ArchiveNotice } from "@/components/shared/ArchiveNotice";
import { PageHeader } from "@/components/shared/PageHeader";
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
      <ArchiveNotice
        title="The historical map is being prepared."
        description="Locations across Karachi, Lahore, Delhi, Bombay, and Lucknow are being documented with verified geographical data, historical context, relevant dates, and source references."
      />
    </>
  );
}
