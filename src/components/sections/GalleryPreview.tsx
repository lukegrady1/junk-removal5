import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const images = [
  {
    src: "/images/home/gallery-truck.jpg",
    alt: "Cornerstone Junk Removal truck loaded and ready",
  },
  {
    src: "/images/home/gallery-crew.jpg",
    alt: "Crew clearing out a residential basement",
  },
  {
    src: "/images/home/gallery-commercial.jpg",
    alt: "Commercial cleanout in progress",
  },
];

export function GalleryPreview() {
  return (
    <Section className="bg-surface">
      <Container>
        {/* Header */}
        <FadeIn direction="up">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="inline-block font-body text-xs font-semibold tracking-[0.2em] uppercase text-forest mb-4">
                Recent Work
              </span>
              <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-near-black leading-tight">
                See the results.
              </h2>
            </div>
            <Link
              href="/gallery"
              className="font-body text-sm font-semibold tracking-[0.1em] uppercase text-forest border-b-2 border-forest pb-0.5 hover:text-near-black hover:border-near-black transition-colors self-start md:self-auto"
            >
              View full gallery →
            </Link>
          </div>
        </FadeIn>

        {/* Image grid */}
        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-0 border-2 border-near-black">
          {images.map((img, i) => (
            <StaggerItem key={img.src}>
              <Link href="/gallery" className="group block">
                <div
                  className={`relative h-72 md:h-96 overflow-hidden ${
                    i < images.length - 1 ? "border-b-2 md:border-b-0 md:border-r-2 border-near-black" : ""
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-near-black/0 group-hover:bg-near-black/20 transition-colors duration-300" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
