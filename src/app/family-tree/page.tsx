import { AnimatedSection } from "@/components/animation/AnimatedSection";
import { RevealText } from "@/components/animation/RevealText";
import { FamilyTreeExplorer } from "@/components/family/FamilyTreeExplorer";
import { SourceLinks } from "@/components/home/SourceLinks";
import { Container } from "@/components/shared/Container";
import { PageCTA } from "@/components/shared/PageCTA";
import { PageHeader } from "@/components/shared/PageHeader";
import { FAMILY_GENERATIONS, FAMILY_MEMBER_COUNT } from "@/content/family";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";

export const metadata = getPageMetadata("family-tree");

const FAMILY_SOURCE_IDS = [
  "quaid-academy-life-times",
  "dawn-jinnah-family",
  "dawn-dina-obituary",
  "nazaria-fatima-jinnah",
  "britannica-jinnah",
];

export default function FamilyTreePage() {
  return (
    <>
      <PageHeader
        eyebrow="Family & Descendants"
        title="Family Tree"
        description={PAGE_METADATA["family-tree"].description}
        index="IX"
      />

      <section
        aria-labelledby="family-tree-title"
        className="section-light bg-ivory py-[var(--section-y)] text-charcoal"
      >
        <Container size="wide">
          <AnimatedSection className="max-w-3xl">
            <p className="flex items-center gap-3 text-kicker font-medium text-gold-muted uppercase">
              <span aria-hidden className="h-px w-8 bg-gold-muted/60" />
              Parents, Siblings, and Descendants
            </p>
            <h2 id="family-tree-title" className="mt-5 font-display text-h2 text-charcoal">
              <RevealText text="The people behind the public life." />
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-[1.85] text-charcoal/70">
              Muhammad Ali Jinnah was the eldest of seven children born to Jinnahbhai Poonja and
              Mithibai. This interactive tree follows the family from his parents to his
              great-grandsons, with each person linked to the sources that record them.
            </p>
          </AnimatedSection>

          <div className="mt-10 grid gap-4 border-y border-charcoal/10 py-7 sm:grid-cols-3">
            <div>
              <p className="text-kicker font-medium text-gold-muted uppercase">Generations</p>
              <p className="mt-2 font-display text-3xl text-pakistan-green">
                {FAMILY_GENERATIONS.length}
              </p>
            </div>
            <div>
              <p className="text-kicker font-medium text-gold-muted uppercase">People profiled</p>
              <p className="mt-2 font-display text-3xl text-pakistan-green">
                {FAMILY_MEMBER_COUNT}
              </p>
            </div>
            <div>
              <p className="text-kicker font-medium text-gold-muted uppercase">Recorded children</p>
              <p className="mt-2 font-display text-3xl text-pakistan-green">Seven</p>
            </div>
          </div>

          <div className="mt-14">
            <FamilyTreeExplorer />
          </div>

          <div className="mt-16 grid gap-6 border border-charcoal/10 bg-white/55 p-6 md:p-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="font-display text-2xl text-charcoal">How to read this tree</h2>
              <p className="mt-3 max-w-2xl text-sm leading-[1.85] text-charcoal/70">
                The order of Jinnah&apos;s siblings follows the Quaid-i-Azam Academy&apos;s{" "}
                <cite>Life and Times</cite>. Dawn&apos;s family fact file uses some different forms
                of the same names, including &ldquo;Bunde Ali&rdquo; for Bande Ali and &ldquo;Rahmat
                Ali&rdquo; for Rahmat; both are noted where they occur. Some later lists add a child
                who died in infancy, but that name does not appear in the institutional sources used
                here. Where sources disagree on a date, such as the year of Emibai&apos;s death, the
                difference is stated in the entry rather than resolved. Portraits come from
                public-domain or freely licensed archival collections, with credit and licence shown
                in each entry; names without a located free portrait use a monogram rather than a
                substitute image.
              </p>
            </div>
            <div className="lg:border-l lg:border-charcoal/10 lg:pl-8">
              <p className="text-kicker font-medium text-gold-muted uppercase">
                Sources for this tree
              </p>
              <SourceLinks ids={FAMILY_SOURCE_IDS} tone="light" className="mt-4" />
            </div>
          </div>
        </Container>
      </section>

      <PageCTA
        eyebrow="Family & History"
        title="A family story inside a larger history."
        description="The Jinnah family record opens onto the educational and political world of colonial Bombay and Karachi. Continue with the biography for the public life."
        links={[
          { href: "/biography", label: "Read the biography", primary: true },
          { href: "/legacy", label: "Explore the legacy" },
        ]}
      />
    </>
  );
}
