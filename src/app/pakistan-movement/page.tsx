import { ArchiveNotice } from "@/components/shared/ArchiveNotice";
import { PageHeader } from "@/components/shared/PageHeader";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("pakistan-movement");

export default function PakistanMovementPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Struggle"
        title="The Pakistan Movement"
        description={PAGE_METADATA["pakistan-movement"].description}
        index="III"
      />
      <ArchiveNotice
        title="The political record is being assembled."
        description="Chronological chapters on the Pakistan Movement, its resolutions, and its leadership are being compiled from archival records and official historical collections."
      />
    </>
  );
}
