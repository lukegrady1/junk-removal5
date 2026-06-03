"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-near-black/40"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-white flex flex-col"
          >
            {/* Header row */}
            <div className="flex items-center justify-between px-6 h-16 border-b border-outline-variant shrink-0">
              <span className="font-headline font-extrabold tracking-tight text-near-black text-xl">
                {siteConfig.brandMark}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="flex items-center justify-center w-10 h-10 text-near-black"
                aria-label="Close menu"
              >
                <X size={24} strokeWidth={2} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex flex-col px-6 pt-8 gap-1 grow">
              {siteConfig.nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block font-headline font-extrabold text-4xl text-near-black py-3 border-b border-outline-variant hover:text-forest transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Contact + CTA */}
            <div className="px-6 pb-10 pt-6 border-t border-outline-variant shrink-0 flex flex-col gap-4">
              <a
                href={siteConfig.phoneHref}
                className="font-body text-base font-semibold text-near-black hover:text-forest transition-colors duration-200"
              >
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-body text-sm text-on-surface-variant hover:text-forest transition-colors duration-200"
              >
                {siteConfig.email}
              </a>
              <Button href="/contact" variant="primary" className="w-full mt-2">
                {siteConfig.cta.primary}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
