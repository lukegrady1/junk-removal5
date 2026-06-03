import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-near-black text-sand">
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-14">
        {/* Brand + tagline */}
        <div className="mb-14 border-b border-sand/20 pb-14">
          <p className="font-headline font-extrabold text-5xl md:text-6xl text-sand tracking-tight leading-none mb-4">
            {siteConfig.brandMark}
          </p>
          <p className="font-body text-sand/70 text-base max-w-md">
            {siteConfig.tagline}
          </p>
        </div>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
          {/* Services */}
          <div>
            <h3 className="font-headline font-bold text-sand text-xs tracking-widest uppercase mb-6">
              Services
            </h3>
            <ul className="flex flex-col gap-3">
              {siteConfig.footerServices.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="font-body text-sm text-sand/70 hover:text-sand transition-colors duration-200"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-headline font-bold text-sand text-xs tracking-widest uppercase mb-6">
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              {siteConfig.footerCompany.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-sm text-sand/70 hover:text-sand transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-headline font-bold text-sand text-xs tracking-widest uppercase mb-6">
              Contact
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="font-body text-sm text-sand/70 hover:text-sand transition-colors duration-200"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-body text-sm text-sand/70 hover:text-sand transition-colors duration-200"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span className="font-body text-sm text-sand/70">
                  {siteConfig.address.full}
                </span>
              </li>
              <li>
                <span className="font-body text-sm text-sand/70">
                  {siteConfig.hours.weekday}
                </span>
              </li>
              <li>
                <span className="font-body text-sm text-sand/70">
                  {siteConfig.hours.sunday}
                </span>
              </li>
              <li className="pt-2">
                <span className="font-body text-xs text-sand/50">
                  {siteConfig.insurance}
                </span>
              </li>
              <li>
                <span className="font-body text-xs text-sand/50">
                  {siteConfig.license}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-sand/20">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-sand/50">
            &copy; {year} {siteConfig.businessName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="font-body text-xs text-sand/50 hover:text-sand transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="font-body text-xs text-sand/50 hover:text-sand transition-colors duration-200"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
