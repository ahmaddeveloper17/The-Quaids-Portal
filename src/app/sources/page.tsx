import { ArchiveNotice } from "@/components/shared/ArchiveNotice";
import { PageHeader } from "@/components/shared/PageHeader";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("sources");

export default function SourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Sources & Research Notes"
        description={PAGE_METADATA.sources.description}
        index="IX"
      />
      <ArchiveNotice
        title="The source registry is being compiled."
        description="Verified references, holding institutions, research notes, and image credits will be published here as content is validated across the site."
        showSourcesLink={false}
      />
    </>
  );
}
