import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { FadeIn } from "@/components/motion/FadeIn";

const services = [
  {
    title: "Furniture & Appliance Removal",
    description:
      "Sofas, refrigerators, washers, dryers — we handle anything with weight and bulk, no matter the floor.",
    image: "/images/home/furniture-appliance.jpg",
    href: "/services",
    featured: false,
  },
  {
    title: "Basement & Shed Clear-Outs",
    description:
      "Years of accumulated storage cleared out efficiently. We sort, haul, and leave the space broom-clean.",
    image: "/images/home/basement-shed.jpg",
    href: "/services",
    featured: false,
  },
  {
    title: "Construction Debris",
    description:
      "Drywall, lumber, tiles, and demo waste removed fast so your crew can keep moving.",
    image: "/images/home/construction-debris.jpg",
    href: "/services",
    featured: false,
  },
  {
    title: "Single-Item Pickup",
    description:
      "One heavy piece — mattress, safe, hot tub — handled with care and speed.",
    image: "/images/home/single-item.jpg",
    href: "/services",
    featured: false,
  },
  {
    title: "Estate Cleanouts",
    description:
      "Whole-home and estate cleanouts handled with discretion and efficiency. We coordinate donation, recycling, and disposal in one trip.",
    image: "/images/home/estate-cleanout.jpg",
    href: "/services",
    featured: true,
  },
];

export function ServicesOverview() {
  const standard = services.filter((s) => !s.featured);
  const featured = services.find((s) => s.featured)!;

  return (
    <Section className="bg-surface">
      <Container>
        {/* Header */}
        <FadeIn direction="up">
          <div className="mb-14">
            <span className="inline-block font-body text-xs font-semibold tracking-[0.2em] uppercase text-forest mb-4">
              Core Operations
            </span>
            <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-near-black max-w-xl leading-tight">
              Everything goes. One crew. One price.
            </h2>
          </div>
        </FadeIn>

        {/* Asymmetric grid */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-2 border-near-black">
          {/* 4 standard cards: top-left 2x2 */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2">
            {standard.map((service) => (
              <StaggerItem key={service.title}>
                <Link
                  href={service.href}
                  className="group block border-b-2 border-r-2 border-near-black bg-sand hover:bg-near-black transition-colors duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-headline text-lg font-extrabold tracking-tight text-near-black group-hover:text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant group-hover:text-white/80 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </div>

          {/* Featured tall card */}
          <StaggerItem>
            <Link
              href={featured.href}
              className="group flex flex-col h-full border-l-0 md:border-l-0 lg:border-l-2 border-near-black bg-forest hover:bg-near-black transition-colors duration-300"
            >
              <div className="relative flex-1 min-h-[300px] lg:min-h-0 overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/90 to-transparent" />
              </div>
              <div className="p-8 bg-forest group-hover:bg-near-black transition-colors duration-300">
                <span className="inline-block font-body text-xs font-semibold tracking-[0.2em] uppercase text-sand mb-3">
                  Featured
                </span>
                <h3 className="font-headline text-2xl font-extrabold tracking-tight text-white mb-3">
                  {featured.title}
                </h3>
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {featured.description}
                </p>
              </div>
            </Link>
          </StaggerItem>
        </Stagger>

        {/* View all link */}
        <FadeIn delay={0.2} direction="up">
          <div className="mt-8 flex justify-end">
            <Link
              href="/services"
              className="font-body text-sm font-semibold tracking-[0.1em] uppercase text-forest border-b-2 border-forest pb-0.5 hover:text-near-black hover:border-near-black transition-colors"
            >
              View all services →
            </Link>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
