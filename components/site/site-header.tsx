"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { primaryNav } from "@/lib/site-nav";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const bookHref = pathname === "/" ? "#discovery-form" : "/contact";

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-panel/80 backdrop-blur-xl"
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenuOpen(false);
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 py-3 sm:gap-4 sm:py-4">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3 rounded-full border border-line bg-panel px-3 py-2 transition-colors hover:border-black/20 hover:bg-panel-strong"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-sm font-black tracking-tight text-white">
              U
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-[0.18em] text-foreground">
                Uniintel
              </span>
              <span className="hidden truncate text-xs text-mist min-[400px]:block">
                Specialty clinic capacity
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-line bg-panel p-1 xl:flex"
          >
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="rounded-full px-4 py-2 text-sm text-mist transition-colors hover:bg-black/[0.04] hover:text-foreground aria-[current=page]:bg-black/[0.04] aria-[current=page]:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              asChild
              size="sm"
              className="hidden h-11 sm:inline-flex xl:h-9"
            >
              <Link href={bookHref}>Book a discovery call</Link>
            </Button>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel text-foreground transition-colors hover:bg-panel-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25 xl:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Section links"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-panel px-4 pb-5 pt-2 sm:px-6 xl:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center border-b border-line text-base font-medium text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Button asChild size="lg" className="mt-4 sm:hidden">
              <Link href={bookHref} onClick={() => setMenuOpen(false)}>
                Book a discovery call
              </Link>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
