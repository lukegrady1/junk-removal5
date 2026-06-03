import { Star } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";

const testimonials = [
  {
    quote:
      "They took everything from my father's old shop in three hours. Pricing was exactly what they said on the phone. Incredible muscle.",
    name: "Greg Thibodeau",
    role: "Homeowner, Merrimack",
  },
  {
    quote:
      "Cornerstone is the only crew I trust for my property management cleanouts. Fast, clean, and zero surprises on the bill.",
    name: "Sarah Jenkins",
    role: "Property Manager, Nashua",
  },
];

export function Testimonials() {
  return (
    <Section className="bg-sand">
      <Container>
        {/* Header */}
        <FadeIn direction="up">
          <div className="mb-14">
            <span className="inline-block font-body text-xs font-semibold tracking-[0.2em] uppercase text-forest mb-4">
              Client Reviews
            </span>
            <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-near-black leading-tight max-w-lg">
              Straight from the customers.
            </h2>
          </div>
        </FadeIn>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-2 border-near-black">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.15} direction="up">
              <div
                className={`bg-sand p-10 h-full flex flex-col justify-between ${
                  i < testimonials.length - 1
                    ? "border-b-2 md:border-b-0 md:border-r-2 border-near-black"
                    : ""
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={16}
                      className="fill-forest text-forest"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="font-headline text-xl md:text-2xl font-extrabold tracking-tight text-near-black leading-snug mb-8 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Attribution */}
                <div className="border-t-2 border-near-black pt-6">
                  <p className="font-body text-sm font-semibold text-near-black">
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-on-surface-variant tracking-wide mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
