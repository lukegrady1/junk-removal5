import { siteConfig } from "@/lib/site-config";

const items = [
  `${siteConfig.stats.rating} ★ ${siteConfig.stats.reviews} reviews`,
  `Hauling since ${siteConfig.founded}`,
  "Licensed and insured",
  "Flat upfront pricing",
];

export function TrustStrip() {
  return (
    <div className="bg-near-black text-white">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
          {items.map((item) => (
            <div
              key={item}
              className="px-6 py-5 flex items-center justify-center text-center"
            >
              <span className="font-body text-xs font-semibold tracking-[0.15em] uppercase text-white/90">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
