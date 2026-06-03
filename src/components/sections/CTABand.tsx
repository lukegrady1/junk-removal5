import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";

export function CTABand() {
  return (
    <section className="bg-forest py-20 md:py-24">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          {/* Text */}
          <FadeIn direction="up">
            <div>
              <h2 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-white leading-tight">
                Clear the clutter today.
              </h2>
              <a
                href={siteConfig.phoneHref}
                className="mt-4 inline-block font-body text-lg font-semibold text-white/80 hover:text-white transition-colors"
              >
                {siteConfig.phone}
              </a>
            </div>
          </FadeIn>

          {/* CTA */}
          <FadeIn delay={0.15} direction="up">
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="white" href="/contact">
                {siteConfig.cta.primary}
              </Button>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center justify-center px-8 py-4 font-body text-base font-semibold tracking-[0.02em] border-2 border-white text-white hover:bg-white hover:text-near-black transition-colors duration-200"
              >
                {siteConfig.cta.secondary}
              </a>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
