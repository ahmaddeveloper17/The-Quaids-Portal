import { ArchiveNotice } from "@/components/shared/ArchiveNotice";
import { PageHeader } from "@/components/shared/PageHeader";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("legacy");

export default function LegacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Enduring Influence"
        title="Legacy"
        description={PAGE_METADATA.legacy.description}
        index="VIII"
      />
      <ArchiveNotice
        title="The legacy chapters are being prepared."
        description="This section will examine Muhammad Ali Jinnah's final years, his constitutional and political contributions, and his enduring influence in Pakistan and beyond."
      />
    </>
  );
}
