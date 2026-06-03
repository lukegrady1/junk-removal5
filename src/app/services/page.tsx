import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Services",
};

const services = [
  {
    title: "Whole-home and estate cleanouts",
    body: "Comprehensive clearing services for entire properties. We handle everything from basement to attic, ensuring the estate is left in broom-clean condition for sale or transition.",
    image: "/images/services/estate-cleanout.jpg",
    alt: "Estate cleanout service",
  },
  {
    title: "Furniture and appliance removal",
    body: "Safe extraction of heavy sofas, wardrobes, refrigerators, and washers. Our team manages the heavy lifting and proper disposal or recycling of bulky household items.",
    image: "/images/services/appliance-removal.jpg",
    alt: "Furniture and appliance removal",
  },
  {
    title: "Basement and attic and shed clear-outs",
    body: "Reclaim your storage spaces. We navigate tight stairs and crawlspaces to remove years of accumulated clutter from your secondary storage areas.",
    image: "/images/services/basement-clearout.jpg",
    alt: "Basement and attic clear-out",
  },
  {
    title: "Construction and demolition debris",
    body: "Post-renovation cleanup for homeowners and contractors. We haul away lumber, drywall, flooring, and other job-site waste promptly and safely.",
    image: "/images/services/construction-debris.jpg",
    alt: "Construction and demolition debris removal",
  },
  {
    title: "Yard waste removal",
    body: "Clearing storm debris, fallen branches, brush, and landscaping waste. Keep your property maintained without the hassle of multiple trips to the landfill.",
    image: "/images/services/yard-waste.jpg",
    alt: "Yard waste removal",
  },
  {
    title: "Single-item pickup",
    body: "No job is too small. Whether it is a single old television, a mattress, or an old grill, we provide efficient curbside or in-home pickup services.",
    image: "/images/services/single-item-pickup.jpg",
    alt: "Single item pickup",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-near-black py-24 md:py-32">
        <Container>
          <FadeIn direction="up">
            <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white leading-[0.95] mb-6">
              Our Services
            </h1>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <p className="font-body text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed">
              Professional junk removal and property clearing for residential
              and commercial clients across Southern New Hampshire.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* Service Rows */}
      <Section className="bg-surface">
        <Container>
          <div className="flex flex-col divide-y-2 divide-sand">
            {services.map((service, index) => {
              const isEven = index % 2 === 1;
              return (
                <div
                  key={service.title}
                  className={`flex flex-col lg:flex-row gap-0 ${isEven ? "lg:flex-row-reverse" : ""}`}
                >
                  {/* Image */}
                  <FadeIn
                    direction={isEven ? "right" : "left"}
                    delay={0.1}
                    className="relative w-full lg:w-1/2 min-h-[300px] lg:min-h-[420px] shrink-0"
                  >
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </FadeIn>

                  {/* Text */}
                  <FadeIn
                    direction={isEven ? "left" : "right"}
                    delay={0.2}
                    className="flex flex-col justify-center w-full lg:w-1/2 px-8 py-12 lg:px-16 lg:py-16 bg-surface"
                  >
                    <h2 className="font-headline text-2xl md:text-3xl font-extrabold tracking-tighter text-near-black leading-tight mb-4">
                      {service.title}
                    </h2>
                    <p className="font-body text-base text-on-surface-variant leading-relaxed mb-8">
                      {service.body}
                    </p>
                    <div>
                      <Button variant="primary" href="/contact">
                        Get it hauled
                      </Button>
                    </div>
                  </FadeIn>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
