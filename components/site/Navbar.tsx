"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/brand/Logo";
import { navLinks, type NavLink } from "@/lib/nav";

/**
 * A calm bar on the light ground — no floating pill, no teal behind it, and
 * the teal logo throughout, because there is no dark hero left to sit on.
 *
 * Still exactly three items (see lib/nav.ts) and still the same mobile
 * behaviour: Escape closes, body scroll locks, and it works at 375px.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close on route change (including browser back/forward). React's documented
  // "adjust state during render" pattern — cheaper than an effect, which would
  // paint the open menu once before closing it.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    // Leaving the panel open across the breakpoint would strand the scroll lock.
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  // Three items, no dropdowns. The two internal ones are text links in the
  // bar; the external call is the bar's one button. See lib/nav.ts.
  const textLinks = navLinks.filter((link) => !link.cta);
  const ctaLink = navLinks.find((link) => link.cta);

  const renderLink = (link: NavLink, className: string) =>
    link.external ? (
      <a
        key={link.label}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={closeMobile}
        className={className}
      >
        {link.label}
      </a>
    ) : (
      <Link
        key={link.label}
        href={link.href}
        onClick={closeMobile}
        className={className}
      >
        {link.label}
      </Link>
    );

  return (
    // The bar carries the background, not the <nav> — the mobile panel below
    // is absolutely positioned, so the nav's own box stays exactly bar-height.
    // When the panel was in flow it stretched the fixed nav to ~234px on a
    // phone and its opaque fill sat on top of every hero eyebrow.
    <nav className="fixed top-0 inset-x-0 z-50">
      {/* Scrim: dims the page and gives the expected tap-outside-to-close. */}
      <div
        onClick={closeMobile}
        aria-hidden
        className={cn(
          "lg:hidden fixed inset-0 bg-ink/40 transition-opacity duration-300",
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
      />

      <div
        className={cn(
          "relative bg-background transition-colors duration-200",
          scrolled || mobileOpen
            ? "border-b border-primary/10"
            : "border-b border-transparent",
        )}
      >
        <div className="max-w-5xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0"
            aria-label="Salty Air — home"
            onClick={closeMobile}
          >
            <Logo variant="teal" priority className="h-7" />
          </Link>

          <div className="hidden lg:flex items-center gap-8 font-sans font-medium text-sm text-ink">
            {textLinks.map((link) =>
              renderLink(link, "transition-colors hover:text-primary"),
            )}
          </div>

          <div className="flex items-center gap-1">
            {ctaLink &&
              renderLink(
                ctaLink,
                "rounded-xl bg-primary px-5 py-2.5 font-sans font-semibold text-[13px] md:text-sm text-white whitespace-nowrap transition-colors hover:bg-teal-deep",
              )}

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden flex items-center justify-center w-10 h-10 -mr-2 rounded-lg text-primary transition-colors hover:bg-primary/5"
            >
              {/* Two bars that cross into an X when open. */}
              <span className="relative block w-5 h-4" aria-hidden>
                <span
                  className={cn(
                    "absolute left-0 block w-5 h-0.5 bg-current rounded-full transition-all duration-300",
                    mobileOpen ? "top-[7px] rotate-45" : "top-0.5",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block w-5 h-0.5 bg-current rounded-full transition-all duration-300",
                    mobileOpen ? "top-[7px] -rotate-45" : "top-[13px]",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Same three items as the bar, nothing more. Absolute, so a closed
          panel adds nothing to the fixed nav's height. */}
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden absolute top-full inset-x-0 origin-top transition-all duration-300",
          mobileOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none invisible",
        )}
      >
        <div className="border-t border-primary/10 bg-background px-4 py-3 shadow-sm">
          {navLinks.map((link) =>
            renderLink(
              link,
              "block rounded-xl px-4 py-3 font-sans font-medium text-base text-ink hover:bg-primary/5 transition-colors",
            ),
          )}
        </div>
      </div>
    </nav>
  );
}
