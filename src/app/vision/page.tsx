import { ArchiveNotice } from "@/components/shared/ArchiveNotice";
import { PageHeader } from "@/components/shared/PageHeader";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("vision");

export default function VisionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Principles"
        title="Vision & Quotations"
        description={PAGE_METADATA.vision.description}
        index="V"
      />
      <ArchiveNotice
        title="The quotation collection is being authenticated."
        description="Each quotation is being traced to its original speech, document, or credible source before publication. Unverified attributions circulating online will not be included."
      />
    </>
  );
}
