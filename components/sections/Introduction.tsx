import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function Introduction() {
  return (
    <section id="about" className="section relative overflow-hidden">
      {/* Ploughed-field contours */}
      <svg aria-hidden viewBox="0 0 800 800" fill="none" stroke="currentColor" className="absolute -right-72 -top-20 w-[46rem] text-wheat/35 mask-b-from-40%">
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M${60 + i * 54} 0C${180 + i * 40} 260 ${20 + i * 62} 480 ${240 + i * 46} 800`} strokeWidth="1.25" />
        ))}
      </svg>
      <div className="wrap relative grid items-center gap-x-16 gap-y-14 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative pb-16 pr-10 sm:pr-24 max-lg:max-w-[calc(70svh+6rem)]">
          <Reveal mask>
            <Image src="/images/rice.jpg" alt="Bowl of white rice resting on woven jute" width={1024} height={1081} sizes="(min-width: 1024px) 40vw, 85vw" className="aspect-[4/5] w-full rounded-card object-cover" />
          </Reveal>
          <Reveal mask delay={0.25} className="absolute bottom-0 right-0 w-[58%]">
            <Image src="/images/wheat.jpg" alt="Wheat ears ripening in the sun" width={640} height={408} sizes="(min-width: 1024px) 24vw, 50vw" className="aspect-[4/3] w-full rounded-card border-8 border-ivory object-cover" />
          </Reveal>
        </div>
        <Reveal>
          <h2>Where Agriculture Meets Opportunity.</h2>
          <p className="mt-7 max-w-[58ch] text-lg">
            Every agricultural product has a journey — from the people who cultivate the land to the industries and businesses that depend on it. Jai Baishno Devi Traders helps bridge that journey by sourcing agricultural commodities and supplying them to wholesale buyers and business partners.
          </p>
          <p className="mt-6 max-w-[34ch] font-serif text-2xl leading-snug text-olive">Connecting agricultural roots with the businesses that move the world.</p>
          <Link href="/#owner" className="btn mt-9">About Our Business <ArrowRight size={18} aria-hidden /></Link>
        </Reveal>
      </div>
    </section>
  );
}
