import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const steps = [
  {
    number: "01",
    heading: "Point out what's going",
    description:
      "Walk us through the site. We handle the heavy lifting, stairs, and tight corners.",
  },
  {
    number: "02",
    heading: "Lock in a flat price",
    description:
      "Before we touch a thing, you get an all-inclusive number. No hourly rates or hidden dump fees.",
  },
  {
    number: "03",
    heading: "We carry it all out",
    description:
      "Our crew systematically removes every item with surgical precision to protect your property.",
  },
  {
    number: "04",
    heading: "We sweep and leave",
    description:
      "The job isn't done until the floor is swept clean. We leave your space ready for its next chapter.",
  },
];

export function Process() {
  return (
    <Section className="bg-near-black">
      <Container>
        {/* Header */}
        <FadeIn direction="up">
          <div className="mb-16">
            <span className="inline-block font-body text-xs font-semibold tracking-[0.2em] uppercase text-sand mb-4">
              How it works
            </span>
            <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-white max-w-xl leading-tight">
              Simple. Fast. Done right.
            </h2>
          </div>
        </FadeIn>

        {/* Steps */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-white/20">
          {steps.map((step, i) => (
            <StaggerItem key={step.number}>
              <div className={`p-8 h-full border-white/20 ${i < steps.length - 1 ? "border-b-2 lg:border-b-0 lg:border-r-2" : ""}`}>
                <span className="block font-headline text-7xl font-extrabold tracking-tighter text-forest leading-none mb-6">
                  {step.number}
                </span>
                <h3 className="font-headline text-xl font-extrabold tracking-tight text-white mb-3">
                  {step.heading}
                </h3>
                <p className="font-body text-sm text-white/60 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
