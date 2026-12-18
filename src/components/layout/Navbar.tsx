"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { MobileMenu } from "@/components/layout/MobileMenu";
import { ANNIVERSARY_SHORT, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const DESKTOP_LINKS = NAV_LINKS.filter((link) => link.href !== "/sources");

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuPathname, setMenuPathname] = useState<string | null>(null);

  const closeMenu = useCallback(() => setMenuPathname(null), []);
  const openMenu = useCallback(() => setMenuPathname(pathname), [pathname]);
  const menuOpen = menuPathname === pathname;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const hasBackground = scrolled || menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[var(--z-header)] border-b transition-colors duration-[var(--duration-base)] ease-editorial",
          hasBackground ? "border-gold/15 bg-deep-green/95" : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[var(--header-height)] w-full max-w-wide items-center justify-between gap-6 px-[var(--gutter)]">
          <Link
            href="/"
            aria-label="THE LEGACY — Home"
            className="group flex shrink-0 items-baseline gap-3"
          >
            <span className="font-display text-xl font-semibold tracking-[0.14em] text-ivory uppercase transition-colors group-hover:text-gold md:text-2xl">
              The Legacy
            </span>
            <span aria-hidden className="hidden h-4 w-px bg-gold/40 sm:block" />
            <span className="hidden text-[0.625rem] font-medium tracking-[0.24em] text-gold/80 uppercase sm:block">
              {ANNIVERSARY_SHORT}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-6 wide:gap-7">
              {DESKTOP_LINKS.map((link) => {
                const active = isRouteActive(pathname, link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative py-1 text-[0.6875rem] font-medium tracking-[0.18em] uppercase transition-colors duration-[var(--duration-fast)]",
                        active ? "text-gold" : "text-ivory/70 hover:text-ivory",
                      )}
                    >
                      {link.shortLabel}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 xl:hidden">
            <span className="hidden text-[0.625rem] tracking-[0.22em] text-gold/80 uppercase md:inline">
              {ANNIVERSARY_SHORT}
            </span>
            <button
              type="button"
              onClick={openMenu}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="flex size-11 items-center justify-center rounded-editorial border border-gold/25 text-ivory transition-colors duration-[var(--duration-fast)] hover:border-gold/60 hover:text-gold"
            >
              <Menu aria-hidden className="size-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
