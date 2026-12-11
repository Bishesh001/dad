import Link from "next/link";
import { ArrowRight, Bean, Flower2, Leaf, Sprout, Wheat } from "lucide-react";
import { CoverVideo } from "./CoverVideo";
import { InquiryStrip } from "./InquiryStrip";

const STAGES = [
  { icon: Bean, label: "Sowing" },
  { icon: Sprout, label: "Sprouting" },
  { icon: Leaf, label: "Growing" },
  { icon: Flower2, label: "Ripening" },
  { icon: Wheat, label: "Harvest" },
];

export function Hero() {
  return (
    <section id="home" className="flex flex-col lg:min-h-[max(100svh,50rem)]">
      <div className="cover-sky relative flex grow flex-col overflow-hidden">
        {/* Below lg the video follows the text; from lg it fills the cover behind the title. */}
        <div className="relative order-2 mt-8 h-[27rem] sm:aspect-video sm:h-auto lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto">
          {/* From lg the video sits lower and its sky fades into the cover, so the soil line stays below the text. */}
          <div className="absolute inset-0 lg:top-[10%] lg:-bottom-[10%] lg:mask-t-from-75% lg:mask-t-to-100%"><CoverVideo /></div>
          <div aria-hidden className="cover-scrim absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto w-full px-5 pt-28 lg:pl-[42%] lg:pr-8 lg:pt-[clamp(6.25rem,12svh,9rem)]">
          <h1 className="rise text-[min(10.6vw,3.6rem)] leading-[0.98]! tracking-[-0.025em]! lg:text-[clamp(3.4rem,5.9vw,6.5rem)]">
            From the Fields<br />to the Industries.
          </h1>
          <p className="rise mt-4 font-serif text-xl leading-snug text-olive lg:text-2xl" style={{ animationDelay: "100ms" }}>
            Farm-sourced agricultural commodities. Reliable wholesale supply.
          </p>
          <p className="rise mt-3 max-w-[36rem] leading-relaxed" style={{ animationDelay: "180ms" }}>
            Jai Baishno Devi Traders connects agricultural producers with businesses and industries through dependable wholesale supply of essential agricultural commodities.
          </p>
          <div className="rise mt-6 flex flex-wrap gap-3" style={{ animationDelay: "270ms" }}>
            <Link href="/#products" className="btn">Explore Our Products <ArrowRight size={18} aria-hidden /></Link>
            <Link href="/#contact" className="btn btn-ghost">Contact Our Team</Link>
          </div>
        </div>

        <ol aria-label="The growing journey" className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-5 pb-3 text-ivory lg:pb-5">
          {STAGES.map(({ icon: Icon, label }, i) => (
            <li key={label} className="rise relative flex flex-col items-center gap-1.5 text-center text-[0.7rem] font-semibold sm:text-sm lg:text-base" style={{ animationDelay: `${500 + i * 220}ms` }}>
              {i > 0 && <span aria-hidden className="absolute right-1/2 top-[1.1rem] mr-[1.4rem] h-px w-[calc(100%-2.8rem)] bg-wheat/70 lg:top-6 lg:mr-8 lg:w-[calc(100%-4rem)]" />}
              <span className="grid size-9 place-items-center rounded-full border border-wheat bg-forest/80 text-wheat lg:size-12"><Icon aria-hidden strokeWidth={1.6} className="size-[1.1rem] lg:size-6" /></span>
              {label}
            </li>
          ))}
        </ol>
      </div>
      <InquiryStrip />
    </section>
  );
}
