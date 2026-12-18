import { ArchiveNotice } from "@/components/shared/ArchiveNotice";
import { PageHeader } from "@/components/shared/PageHeader";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("biography");

export default function BiographyPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Life"
        title="Biography"
        description={PAGE_METADATA.biography.description}
        index="I"
      />
      <ArchiveNotice
        title="The biography is being prepared."
        description="Verified chapters tracing Muhammad Ali Jinnah's life from Karachi in 1876 to 1948 are being compiled from primary sources and institutional archives. Each chapter will include citations, archival images, and source notes."
      />
    </>
  );
}
