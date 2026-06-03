import type { Metadata } from "next";
import { Star } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Reviews",
};

const reviews = [
  {
    name: "KAREN BEAULIEU",
    location: "NASHUA",
    quote:
      "Fast, efficient, and left the garage spotless. Best in Nashua.",
  },
  {
    name: "MARK SULLIVAN",
    location: "MERRIMACK",
    quote:
      "They hauled a mountain of construction debris in under an hour. Professionals.",
  },
  {
    name: "LINDA PETERS",
    location: "HUDSON",
    quote:
      "On time and great pricing. No hidden fees or surprises.",
  },
  {
    name: "CHRIS MARTINO",
    location: "HOLLIS",
    quote:
      "Used them for a site clearing. Their crew is incredibly capable.",
  },
  {
    name: "SARAH JENKINS",
    location: "NASHUA",
    quote:
      "Prompt, respectful, and strong. They made a stressful move easy.",
  },
  {
    name: "ROBERT VANCE",
    location: "SALEM",
    quote:
      "Cornerstone is our go-to for commercial debris management.",
  },
];

const stats = [
  { value: "5,000+", label: "Loads Removed" },
  { value: "100%", label: "Insured" },
  { value: "6/7", label: "Days a Week" },
];

function StarRow({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className="fill-forest text-forest"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <>
      {/* Rating Hero */}
      <Section className="bg-near-black">
        <Container>
          <FadeIn direction="up">
            <div className="flex flex-col items-center text-center gap-6 py-8">
              {/* Big star row */}
              <div className="flex gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={36}
                    className="fill-forest text-forest"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <h1 className="font-headline text-6xl md:text-8xl font-extrabold tracking-tighter text-white leading-none">
                {siteConfig.stats.rating}
                <span className="block text-3xl md:text-4xl mt-2 tracking-[0.12em] text-sand">
                  AVERAGE RATING
                </span>
              </h1>

              <p className="font-body text-base md:text-lg text-white/70 max-w-xl leading-relaxed">
                Proven reliability across Southern New Hampshire. See why Nashua
                homeowners and site managers trust Cornerstone for every heavy
                lift.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Review Cards */}
      <Section className="bg-surface">
        <Container>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <StaggerItem key={review.name}>
                <article className="bg-sand border-2 border-near-black p-8 flex flex-col gap-4 h-full">
                  <StarRow />
                  <blockquote className="font-body text-base text-near-black leading-relaxed flex-1">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <footer>
                    <p className="font-headline font-extrabold text-sm tracking-wider text-near-black">
                      {review.name}
                    </p>
                    <p className="font-body text-xs tracking-[0.18em] uppercase text-on-surface-variant mt-0.5">
                      {review.location}
                    </p>
                  </footer>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Stats Row */}
      <Section className="bg-forest">
        <Container>
          <FadeIn direction="up">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-white/20">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center py-8 sm:py-6 px-6 gap-2"
                >
                  <span className="font-headline text-5xl md:text-6xl font-extrabold tracking-tighter text-white">
                    {stat.value}
                  </span>
                  <span className="font-body text-sm font-semibold tracking-[0.18em] uppercase text-white/60">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* CTA Band */}
      <CTABand />
    </>
  );
}
