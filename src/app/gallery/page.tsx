import type { Metadata } from "next";
import Image from "next/image";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Gallery",
};

const galleryImages = [
  {
    src: "/images/gallery/construction-cleanout.jpg",
    alt: "Construction Cleanout",
    className: "col-span-2 row-span-1",
  },
  {
    src: "/images/gallery/empty-warehouse.jpg",
    alt: "Empty Warehouse",
    className: "col-span-1 row-span-2",
  },
  {
    src: "/images/gallery/furniture-removal.jpg",
    alt: "Furniture Removal",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/gallery/ewaste-pile.jpg",
    alt: "E-waste Pile",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/gallery/full-load-action.jpg",
    alt: "Full Load Action",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/images/gallery/bin-lineup.jpg",
    alt: "Bin Lineup",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/gallery/scrap-metal-detail.jpg",
    alt: "Scrap Metal Detail",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/gallery/cleared-site.jpg",
    alt: "Cleared Site",
    className: "col-span-2 row-span-1",
  },
  {
    src: "/images/gallery/yard-waste.jpg",
    alt: "Yard Waste",
    className: "col-span-1 row-span-1",
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Photo Mosaic Grid */}
      <section aria-label="Photo Gallery">
        <div
          className="
            grid
            grid-cols-2 md:grid-cols-4
            [grid-auto-rows:240px] md:[grid-auto-rows:300px]
            gap-[2px]
            bg-near-black
          "
        >
          {galleryImages.map((img) => (
            <div
              key={img.src}
              className={`relative overflow-hidden ${img.className}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA Band */}
      <CTABand />
    </>
  );
}
