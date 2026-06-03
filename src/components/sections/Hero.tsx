import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] bg-surface flex items-center overflow-hidden">
      {/* Grid */}
      <div className="w-full grid lg:grid-cols-2 min-h-[92vh]">
        {/* Left: Text */}
        <div className="flex flex-col justify-center px-6 md:px-10 lg:px-16 py-20 lg:py-0 z-10">
          <FadeIn delay={0} direction="up">
            <span className="inline-block font-body text-xs font-semibold tracking-[0.2em] uppercase text-forest mb-6 border-2 border-forest px-3 py-1 w-fit">
              Southern New Hampshire
            </span>
          </FadeIn>

          <FadeIn delay={0.1} direction="up">
            <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-near-black leading-[0.95] mb-6">
              Hauled away.
              <br />
              Floor swept.
            </h1>
          </FadeIn>

          <FadeIn delay={0.2} direction="up">
            <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-lg mb-10 leading-relaxed">
              Honest flat pricing and real muscle for homes and businesses across
              Southern New Hampshire.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} direction="up">
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <Button variant="primary" href="/contact">
                {siteConfig.cta.primary}
              </Button>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center justify-center px-8 py-4 font-body text-base font-semibold tracking-[0.02em] border-2 border-near-black text-near-black hover:bg-near-black hover:text-white transition-colors duration-200"
              >
                {siteConfig.phone}
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.4} direction="up">
            <p className="mt-8 font-body text-sm text-on-surface-variant tracking-wide">
              {siteConfig.serviceArea}
            </p>
          </FadeIn>
        </div>

        {/* Right: Image */}
        <div className="relative min-h-[400px] lg:min-h-full">
          <Image
            src="/images/home/hero.jpg"
            alt="Cornerstone Junk Removal crew at work"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Overlay strip on left edge of image for visual separation */}
          <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-surface to-transparent hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
