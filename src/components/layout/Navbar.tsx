"use client";

import { Menu, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { MobileMenu } from "@/components/layout/MobileMenu";
import { SiteSearch } from "@/components/search/SiteSearch";
import { ANNIVERSARY_SHORT, NAV_LINKS, type NavLink } from "@/lib/constants";
import { cn } from "@/lib/utils";

const DESKTOP_LINKS = NAV_LINKS.filter((link) => link.href !== "/sources");
const DESKTOP_LINKS_LEFT = DESKTOP_LINKS.slice(0, 4);
const DESKTOP_LINKS_RIGHT = DESKTOP_LINKS.slice(4);

const HOME_SECTION_LINKS = [
  { id: "introduction", href: "/biography" },
  { id: "journey", href: "/pakistan-movement" },
  { id: "timeline-preview", href: "/timeline" },
  { id: "speeches-preview", href: "/speeches" },
  { id: "vision-wall", href: "/vision" },
  { id: "museum-preview", href: "/museum" },
  { id: "final-tribute", href: "/legacy" },
] as const;

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function BrandMark() {
  return (
    <span className="flex flex-col items-center">
      <span className="font-display text-[0.95rem] leading-none font-semibold tracking-[0.14em] whitespace-nowrap text-ivory uppercase transition-colors duration-300 group-hover/brand:text-gold-light sm:text-[1.05rem] sm:tracking-[0.18em]">
        The Quaid&apos;s Portal
      </span>
      <span className="mt-1.5 flex items-center gap-1.5 text-[0.5rem] leading-none font-medium tracking-[0.28em] text-gold/80 uppercase">
        <span aria-hidden className="h-px w-3 bg-gradient-to-r from-transparent to-gold/60" />
        {ANNIVERSARY_SHORT}
        <span aria-hidden className="h-px w-3 bg-gradient-to-l from-transparent to-gold/60" />
      </span>
    </span>
  );
}

function PillLink({
  link,
  active,
  current,
}: {
  link: NavLink;
  active: boolean;
  current: "page" | "location";
}) {
  return (
    <li>
      <Link
        href={link.href}
        aria-current={active ? current : undefined}
        className={cn(
          "relative flex items-center rounded-full px-2.5 py-2 text-[0.6875rem] font-medium tracking-[0.12em] whitespace-nowrap uppercase transition-colors duration-300 after:absolute after:inset-x-2.5 after:bottom-1 after:h-px after:origin-center after:bg-gold/80 after:transition-transform after:duration-300 focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none",
          active
            ? "bg-gold/10 text-gold-light after:scale-x-100"
            : "text-ivory/65 after:scale-x-0 hover:bg-gold/10 hover:text-gold-light hover:after:scale-x-100",
        )}
      >
        {link.shortLabel}
      </Link>
    </li>
  );
}

function SearchPillButton({ onClick }: { onClick: () => void }) {
  return (
    <li className="ml-1 border-l border-gold/15 pl-2">
      <button
        type="button"
        onClick={onClick}
        aria-label="Search the website"
        aria-keyshortcuts="Control+K Meta+K"
        title="Search the website (Ctrl+K)"
        className="group/search flex size-9 items-center justify-center rounded-full text-ivory/65 transition-colors duration-300 hover:bg-gold/10 hover:text-gold-light focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none"
      >
        <Search
          aria-hidden
          className="size-4 transition-transform duration-300 group-hover/search:scale-110"
          strokeWidth={1.5}
        />
      </button>
    </li>
  );
}

function SearchIconButton({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Search the website"
      aria-keyshortcuts="Control+K Meta+K"
      title="Search the website (Ctrl+K)"
      className={cn(
        "group/search flex size-11 items-center justify-center rounded-full border border-gold/20 bg-ivory/5 text-ivory transition-colors duration-300 hover:border-gold/50 hover:bg-gold/10 hover:text-gold focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none",
        className,
      )}
    >
      <Search
        aria-hidden
        className="size-4 transition-transform duration-300 group-hover/search:scale-110"
        strokeWidth={1.5}
      />
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuPathname, setMenuPathname] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuPathname(null), []);
  const openMenu = useCallback(() => setMenuPathname(pathname), [pathname]);
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openSearchFromMenu = useCallback(() => {
    setMenuPathname(null);
    setSearchOpen(true);
  }, []);
  const menuOpen = menuPathname === pathname;

  useEffect(() => {
    const handleShortcut = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenuPathname(null);
        setSearchOpen((current) => !current);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    let frame = 0;
    let lastState = false;
    let lastSection: string | null = null;

    const update = () => {
      frame = 0;
      const nextState = window.scrollY > 24;

      if (nextState !== lastState) {
        lastState = nextState;
        setScrolled(nextState);
      }

      let nextSection: string | null = null;

      if (pathname === "/") {
        const marker = window.innerHeight * 0.38;

        for (const section of HOME_SECTION_LINKS) {
          const element = document.getElementById(section.id);

          if (element && element.getBoundingClientRect().top <= marker) {
            nextSection = section.href;
          }
        }
      }

      if (nextSection !== lastSection) {
        lastSection = nextSection;
        setActiveSection(nextSection);
      }
    };

    const handleScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [pathname]);

  const routeHref = NAV_LINKS.find((link) => isRouteActive(pathname, link.href))?.href ?? null;
  const activeHref = pathname === "/" ? activeSection : routeHref;
  const current = pathname === "/" ? "location" : "page";

  const surfaceClass = scrolled
    ? "border-gold/35 bg-deep-green/90 shadow-[0_20px_55px_rgba(0,0,0,0.5)]"
    : "border-gold/25 bg-deep-green/70 shadow-[0_16px_45px_rgba(0,0,0,0.32)]";

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[var(--z-header)] px-[var(--gutter)] pt-4 sm:pt-5">
        <div
          className={cn(
            "pointer-events-auto mx-auto grid w-full max-w-[27rem] grid-cols-[1fr_auto_1fr] items-center rounded-full border px-3 py-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 ease-editorial xl:hidden",
            surfaceClass,
          )}
        >
          <SearchIconButton onClick={openSearch} className="justify-self-start" />
          <Link
            href="/"
            aria-label="The Quaid's Portal — Home"
            className="group/brand flex items-center justify-center rounded-full px-3 py-1 focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none"
          >
            <BrandMark />
          </Link>
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex size-11 items-center justify-center justify-self-end rounded-full border border-gold/20 bg-ivory/5 text-ivory transition-colors duration-300 hover:border-gold/50 hover:bg-gold/10 hover:text-gold focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none"
          >
            <Menu aria-hidden className="size-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="hidden justify-center xl:flex">
          <nav
            aria-label="Primary"
            className={cn(
              "pointer-events-auto inline-flex items-center justify-center rounded-full border text-ivory backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 ease-editorial",
              surfaceClass,
            )}
          >
            <div className="grid w-[66rem] shrink-0 grid-cols-[1fr_auto_1fr] items-center px-2 py-1.5">
              <ul className="flex items-center justify-end gap-0.5 pr-2">
                {DESKTOP_LINKS_LEFT.map((link) => (
                  <PillLink
                    key={link.href}
                    link={link}
                    active={activeHref === link.href}
                    current={current}
                  />
                ))}
              </ul>

              <Link
                href="/"
                aria-label="The Quaid's Portal — Home"
                className="group/brand mx-1 flex shrink-0 items-center justify-center rounded-full px-4 py-1.5 focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none"
              >
                <BrandMark />
              </Link>

              <ul className="flex items-center justify-start gap-0.5 pl-2">
                {DESKTOP_LINKS_RIGHT.map((link) => (
                  <PillLink
                    key={link.href}
                    link={link}
                    active={activeHref === link.href}
                    current={current}
                  />
                ))}
                <SearchPillButton onClick={openSearch} />
              </ul>
            </div>
          </nav>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        onOpenSearch={openSearchFromMenu}
        activeHref={activeHref}
        activeCurrent={current}
      />
      <SiteSearch open={searchOpen} onClose={closeSearch} />
    </>
  );
}
