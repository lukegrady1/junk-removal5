"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { MobileNav } from "./MobileNav";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-8">
          {/* Brand */}
          <Link
            href="/"
            className="font-headline font-extrabold tracking-tight text-near-black text-xl shrink-0"
          >
            {siteConfig.brandMark}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {siteConfig.nav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "font-body text-sm font-semibold tracking-wide transition-colors duration-200 pb-0.5",
                    isActive
                      ? "text-forest border-b-2 border-forest"
                      : "text-near-black hover:text-forest border-b-2 border-transparent",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop right actions */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href={siteConfig.phoneHref}
              className="font-body text-sm font-semibold text-near-black hover:text-forest transition-colors duration-200"
            >
              {siteConfig.phone}
            </a>
            <Button href="/contact" variant="primary" className="py-2.5 px-6 text-sm">
              {siteConfig.cta.primary}
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="md:hidden flex items-center justify-center w-10 h-10 text-near-black"
            aria-label="Open menu"
          >
            <Menu size={24} strokeWidth={2} />
          </button>
        </div>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
