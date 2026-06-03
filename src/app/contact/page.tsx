import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { CTABand } from "@/components/sections/CTABand";
import { ContactForm } from "@/components/forms/ContactForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-near-black py-20 md:py-28">
        <Container>
          <FadeIn direction="up">
            <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tighter text-white leading-[1.05] mb-5">
              Request a Pickup
            </h1>
            <p className="font-body text-lg text-white/70 max-w-xl">
              Professional junk removal for Nashua and Southern New Hampshire.
              Fill out the form below or call us directly for an immediate
              estimate.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* ── Two-column: Form + Info card ── */}
      <Section className="bg-surface">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
            {/* Left: Contact Form */}
            <FadeIn direction="up" delay={0.05}>
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-near-black/50 mb-6">
                  Send us a message
                </p>
                <ContactForm />
              </div>
            </FadeIn>

            {/* Right: Contact info card */}
            <FadeIn direction="up" delay={0.15}>
              <div className="flex flex-col gap-0">
                {/* Info card */}
                <div className="border border-near-black bg-white p-8 flex flex-col gap-6">
                  <p className="text-sm font-bold uppercase tracking-widest text-near-black/50">
                    Contact Details
                  </p>

                  {/* Phone */}
                  <a
                    href={siteConfig.phoneHref}
                    className="flex items-start gap-4 group"
                  >
                    <span className="mt-0.5 text-forest shrink-0">
                      <Phone size={20} strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-near-black/40 mb-1">
                        Phone
                      </p>
                      <p className="font-headline text-xl font-extrabold tracking-tight text-near-black group-hover:text-forest transition-colors">
                        {siteConfig.phone}
                      </p>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-start gap-4 group"
                  >
                    <span className="mt-0.5 text-forest shrink-0">
                      <Mail size={20} strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-near-black/40 mb-1">
                        Email
                      </p>
                      <p className="font-headline text-xl font-extrabold tracking-tight text-near-black group-hover:text-forest transition-colors">
                        {siteConfig.email}
                      </p>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 text-forest shrink-0">
                      <MapPin size={20} strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-near-black/40 mb-1">
                        Location
                      </p>
                      <p className="font-headline text-xl font-extrabold tracking-tight text-near-black">
                        {siteConfig.address.full}
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 text-forest shrink-0">
                      <Clock size={20} strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-near-black/40 mb-1">
                        Hours
                      </p>
                      <p className="font-headline text-xl font-extrabold tracking-tight text-near-black">
                        {siteConfig.hours.weekday}
                      </p>
                      <p className="font-body text-sm text-near-black/50 mt-1">
                        {siteConfig.hours.sunday}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Map image — flush below info card */}
                <div className="relative w-full aspect-[4/3] border border-t-0 border-near-black overflow-hidden">
                  <Image
                    src="/images/contact/map.jpg"
                    alt="Service area map for Nashua and Southern New Hampshire"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* ── CTA Band ── */}
      <CTABand />
    </>
  );
}
