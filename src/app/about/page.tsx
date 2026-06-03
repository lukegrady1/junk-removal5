import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { CTABand } from "@/components/sections/CTABand";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
};

const stats = [
  { value: "10+", label: "Years Hauling" },
  { value: "5.4k", label: "Loads Cleared" },
  { value: "24", label: "Towns Covered" },
];

const values = [
  {
    title: "One flat price",
    body: "The quote we give is the price you pay. No fuel surcharges, no hidden disposal fees, and no surprise labor costs.",
  },
  {
    title: "Property respect",
    body: "We navigate tight hallways and finished floors with precision. We leave your site swept and cleaner than we found it.",
  },
  {
    title: "Landfill diversion",
    body: "We sort every load. Donatable items go to local charities, recyclables go to processing, and junk is a last resort.",
  },
];

const towns = ["Nashua", "Hudson", "Merrimack", "Manchester"];

const credentials = [
  "State Hauling License #6621-09",
  "Commercial Liability Insurance Active",
  "Workers Compensation Active",
];

export default function AboutPage() {
  return (
    <>
      {/* Story Hero */}
      <Section className="bg-surface">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Text */}
            <div>
              <FadeIn direction="up">
                <span className="inline-block font-body text-xs font-semibold tracking-[0.2em] uppercase text-forest mb-6 border-2 border-forest px-3 py-1">
                  Built in Nashua
                </span>
              </FadeIn>

              <FadeIn direction="up" delay={0.1}>
                <h1 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tighter text-near-black leading-[0.95] mb-8">
                  Hard work is our foundation.
                </h1>
              </FadeIn>

              <FadeIn direction="up" delay={0.2}>
                <div className="space-y-5 mb-10">
                  <p className="font-body text-base text-on-surface-variant leading-relaxed">
                    Cornerstone Junk Removal didn&apos;t start in a boardroom.
                    It started with one beat-up truck and a simple realization:
                    Nashua needed a hauling service that showed up when they
                    said they would and did the job right the first time.
                  </p>
                  <p className="font-body text-base text-on-surface-variant leading-relaxed">
                    We grew by treating every property like our own. We
                    don&apos;t cut corners and we don&apos;t play games with
                    pricing. From a single couch to a full estate cleanout, our
                    mission remains the same: clear the clutter so you can get
                    back to business.
                  </p>
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.3}>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-block font-body text-sm font-semibold text-near-black border-2 border-near-black px-4 py-2">
                    Fully Licensed &amp; Insured
                  </span>
                  <span className="inline-block font-body text-sm font-semibold text-near-black border-2 border-near-black px-4 py-2">
                    Proudly Local Roots
                  </span>
                </div>
              </FadeIn>
            </div>

            {/* Right: Image */}
            <FadeIn direction="left" delay={0.15}>
              <div className="relative w-full aspect-[4/3] lg:aspect-[3/4]">
                <Image
                  src="/images/about/crew.jpg"
                  alt="Cornerstone Junk Removal crew"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* Stats Row */}
      <section className="bg-near-black py-16 md:py-20">
        <Container>
          <Stagger className="grid grid-cols-1 sm:grid-cols-3 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-white/20">
            {stats.map((stat) => (
              <StaggerItem key={stat.label} className="px-8 py-10 sm:py-0 sm:px-12 first:pl-0 last:pr-0">
                <div className="font-headline text-6xl md:text-7xl font-extrabold tracking-tighter text-white leading-none mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-sm font-semibold tracking-[0.15em] uppercase text-white/50">
                  {stat.label}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Values */}
      <Section className="bg-surface">
        <Container>
          <FadeIn direction="up">
            <div className="mb-12 max-w-2xl">
              <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-near-black leading-tight mb-4">
                Our Integrity
              </h2>
              <p className="font-body text-base text-on-surface-variant leading-relaxed">
                We operate on a straightforward set of rules. No surprises, no
                mess left behind, and no landfill-first mentality.
              </p>
            </div>
          </FadeIn>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-0 border-2 border-sand">
            {values.map((value, index) => (
              <StaggerItem
                key={value.title}
                className={`p-10 ${index < values.length - 1 ? "border-b-2 md:border-b-0 md:border-r-2 border-sand" : ""}`}
              >
                <div className="w-8 h-1 bg-forest mb-6" />
                <h3 className="font-headline text-xl font-extrabold tracking-tighter text-near-black mb-4">
                  {value.title}
                </h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  {value.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Local Focus */}
      <Section className="bg-surface-container">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left */}
            <FadeIn direction="up">
              <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-near-black leading-tight mb-6">
                Serving Southern New Hampshire
              </h2>
              <p className="font-body text-base text-on-surface-variant leading-relaxed mb-10">
                Based in Nashua, we cover Hillsborough and Rockingham counties
                daily. Being local means we know the local transfer stations,
                the donation centers, and the fastest routes to your door.
              </p>

              {/* Towns */}
              <div className="mb-10">
                <p className="font-body text-xs font-semibold tracking-[0.18em] uppercase text-forest mb-4">
                  Towns We Serve
                </p>
                <div className="flex flex-wrap gap-2">
                  {towns.map((town) => (
                    <span
                      key={town}
                      className="font-body text-sm font-semibold text-near-black border-2 border-near-black px-4 py-2"
                    >
                      {town}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Right: Credentials */}
            <FadeIn direction="up" delay={0.15}>
              <div className="border-2 border-sand">
                <div className="px-8 py-6 border-b-2 border-sand">
                  <p className="font-body text-xs font-semibold tracking-[0.18em] uppercase text-forest">
                    Credentials
                  </p>
                </div>
                <div className="divide-y-2 divide-sand">
                  {credentials.map((cred) => (
                    <div key={cred} className="flex items-center gap-4 px-8 py-6">
                      <div className="w-2 h-2 bg-forest shrink-0" />
                      <span className="font-body text-sm font-medium text-near-black">
                        {cred}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
