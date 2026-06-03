import { Check, Shield } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const guaranteeItems = [
  {
    icon: Shield,
    label: "Licensed & Fully Insured",
    description:
      "State hauling license and comprehensive insurance on every job. Your property is always protected.",
  },
  {
    icon: Check,
    label: "Eco-Conscious Recycling First",
    description:
      "Items sorted for donation to local NH charities and certified recycling before anything touches a landfill.",
  },
  {
    icon: Check,
    label: "Upfront Guaranteed Estimates",
    description:
      "Your price is locked before we lift a finger. No surprises, no add-ons after the work is done.",
  },
  {
    icon: Check,
    label: "Post-Job Site Sweep Included",
    description:
      "Every job ends with a floor sweep. We don't leave until your space is clean and ready.",
  },
];

export function Guarantee() {
  return (
    <Section className="bg-surface">
      <Container>
        {/* Header */}
        <FadeIn direction="up">
          <div className="mb-16 max-w-2xl">
            <span className="inline-block font-body text-xs font-semibold tracking-[0.2em] uppercase text-forest mb-4">
              Our Promise
            </span>
            <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-near-black leading-tight">
              Clean-up and flat-price guarantee.
            </h2>
          </div>
        </FadeIn>

        {/* Items */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-near-black">
          {guaranteeItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.label}>
                <div
                  className={`p-8 h-full ${
                    i < guaranteeItems.length - 1
                      ? "border-b-2 lg:border-b-0 lg:border-r-2 border-near-black"
                      : ""
                  }`}
                >
                  <div className="w-10 h-10 border-2 border-forest flex items-center justify-center mb-6">
                    <Icon size={18} className="text-forest" strokeWidth={2.5} />
                  </div>
                  <h3 className="font-headline text-lg font-extrabold tracking-tight text-near-black mb-3">
                    {item.label}
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
