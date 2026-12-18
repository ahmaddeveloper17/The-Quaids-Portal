import Link from "next/link";

import { Container } from "@/components/shared/Container";
import {
  ANNIVERSARY_LABEL,
  ANNIVERSARY_YEAR,
  LIFE_YEARS,
  NAV_LINKS,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/constants";

const HISTORY_HREFS: ReadonlyArray<string> = [
  "/biography",
  "/timeline",
  "/pakistan-movement",
  "/legacy",
];

const EXPLORE_HREFS: ReadonlyArray<string> = [
  "/speeches",
  "/vision",
  "/museum",
  "/interactive-map",
];

const historyLinks = NAV_LINKS.filter((link) => HISTORY_HREFS.includes(link.href));
const exploreLinks = NAV_LINKS.filter((link) => EXPLORE_HREFS.includes(link.href));

type FooterColumnProps = {
  title: string;
  links: ReadonlyArray<(typeof NAV_LINKS)[number]>;
};

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h2 className="text-kicker font-medium text-gold/80 uppercase">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-ivory/75 transition-colors duration-[var(--duration-fast)] hover:text-gold"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-deep-green text-ivory">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 -bottom-10 font-display text-[22vw] leading-none text-gold/[0.04] select-none"
      >
        150
      </span>

      <Container size="wide" className="relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-display text-2xl tracking-[0.14em] text-ivory uppercase transition-colors hover:text-gold"
            >
              The Legacy
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ivory/70">
              A digital historical tribute to Muhammad Ali Jinnah on the 150th anniversary of his
              birth.
            </p>
            <p className="mt-5 text-[0.625rem] font-medium tracking-[0.24em] text-gold/80 uppercase">
              {ANNIVERSARY_LABEL}
            </p>
            <p lang="ur" dir="rtl" className="mt-5 text-lg text-ivory/70">
              قائدِ اعظم محمد علی جناح
            </p>
            <p className="mt-1 text-xs text-ivory/60">{LIFE_YEARS}</p>
          </div>

          <FooterColumn title="History" links={historyLinks} />
          <FooterColumn title="Explore" links={exploreLinks} />

          <div>
            <h2 className="text-kicker font-medium text-gold/80 uppercase">Research</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="/sources"
                  className="text-sm text-ivory/75 transition-colors duration-[var(--duration-fast)] hover:text-gold"
                >
                  Sources &amp; Research Notes
                </Link>
              </li>
            </ul>
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-ivory/60">
              Every quotation, transcript, and historical image is attributed to its original source
              or holding institution.
            </p>
            <p className="mt-5 font-display text-sm text-gold/70 italic">{SITE_TAGLINE}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-gold/15 pt-6 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {ANNIVERSARY_YEAR} {SITE_NAME}. An independent educational tribute.
          </p>
          <p className="max-w-md leading-relaxed md:text-right">
            Corrections, source updates, and research notes are documented on the sources page.
          </p>
        </div>
      </Container>
    </footer>
  );
}
