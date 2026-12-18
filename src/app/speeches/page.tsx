import { ArchiveNotice } from "@/components/shared/ArchiveNotice";
import { PageHeader } from "@/components/shared/PageHeader";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("speeches");

export default function SpeechesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Oratory"
        title="Speeches"
        description={PAGE_METADATA.speeches.description}
        index="IV"
      />
      <ArchiveNotice
        title="The speech archive is being transcribed and verified."
        description="Speeches will be published with their historical background, exact text, language information, and original sources. No transcript or audio recording will be presented without verification."
      />
    </>
  );
}
