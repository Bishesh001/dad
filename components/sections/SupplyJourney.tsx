"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

// Line drawings echo the logo: even, rounded, unfilled strokes.
const field = (
  <>
    <circle cx="92" cy="32" r="12" />
    <path d="M6 62c18-12 34-12 50-2s38 10 58-4M60 64 20 112M60 64l-14 48M60 64l14 48M60 64l40 48M6 80l30-12M114 80 84 68" />
    <path d="M34 54V22M34 30c-9 0-11-6-11-11 8 0 11 5 11 11Zm0 0c9 0 11-6 11-11-8 0-11 5-11 11Zm0 13c-9 0-11-6-11-11 8 0 11 5 11 11Zm0 0c9 0 11-6 11-11-8 0-11 5-11 11Z" />
  </>
);
const grain = (
  <>
    <path d="M12 66h96c0 24-20 40-48 40S12 90 12 66ZM40 106v8h40v-8M22 66c4-20 20-34 38-34s34 14 38 34" />
    <path d="M60 40c5 5 5 11 0 16-5-5-5-11 0-16ZM42 50c5 3 6 8 2 12-5-3-6-8-2-12ZM78 50c-5 3-6 8-2 12 5-3 6-8 2-12ZM60 6c5 5 5 11 0 16-5-5-5-11 0-16Z" />
  </>
);
const sacks = (
  <path d="M14 112c-6-14-4-28 4-38h30c8 10 10 24 4 38ZM68 112c-6-14-4-28 4-38h30c8 10 10 24 4 38ZM41 62c-5-11-3-20 4-28h30c7 8 9 17 4 28ZM18 74l2-9h26l2 9M72 74l2-9h26l2 9M45 34l2-9h26l2 9M60 41v13M33 84v16M87 84v16" />
);
const truck = (
  <>
    <path d="M18 90H8V34h66v56H46M74 50h20l18 20v20h-9M74 90h3M82 58h9l11 13H82Z" />
    <circle cx="32" cy="92" r="13" />
    <circle cx="90" cy="92" r="13" />
    <path d="M41 76V44M41 54c-7 0-9-5-9-9 6 0 9 4 9 9Zm0 0c7 0 9-5 9-9-6 0-9 4-9 9Zm0 12c-7 0-9-5-9-9 6 0 9 4 9 9Zm0 0c7 0 9-5 9-9-6 0-9 4-9 9Z" />
  </>
);

const STAGES = [
  { title: "Agricultural Sourcing", text: "We connect with agricultural producers and source available commodities.", art: field },
  { title: "Product Selection", text: "Products are identified and selected according to business requirements and availability.", art: grain },
  { title: "Wholesale Coordination", text: "We coordinate supply between producers, buyers, and commercial partners.", art: sacks },
  { title: "Business Delivery", text: "Products move toward wholesalers, retailers, processors, and industries.", art: truck },
];

export function SupplyJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.65"] });
  const spring = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const progress = still ? 1 : spring;

  return (
    <section id="process" className="section bg-forest text-on-dark">
      <div className="wrap">
        <Reveal><h2 className="max-w-[16ch] text-ivory!">From Agricultural Land to Your Business.</h2></Reveal>
        <div ref={ref} className="relative mt-16 lg:mt-20">
          <div aria-hidden className="absolute bottom-0 left-[7px] top-2 w-0.5 bg-white/15 lg:hidden">
            <motion.div className="h-full origin-top bg-wheat" style={{ scaleY: progress }} />
          </div>
          <div aria-hidden className="absolute inset-x-0 top-[11.45rem] hidden h-0.5 bg-white/15 lg:block">
            <motion.div className="h-full origin-left bg-wheat" style={{ scaleX: progress }} />
          </div>
          <ol className="grid gap-14 pl-12 lg:grid-cols-4 lg:gap-8 lg:pl-0">
            {STAGES.map((s, i) => (
              <li key={s.title} className="relative">
                <span aria-hidden className="absolute -left-12 top-2 size-4 rounded-full border-2 border-wheat bg-forest lg:left-0 lg:top-[11rem]" />
                <Reveal delay={i * 0.12}>
                  <svg aria-hidden viewBox="0 0 120 120" className="size-28 text-wheat lg:size-36" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{s.art}</svg>
                  <p className="mt-6 font-serif text-xl text-wheat lg:mt-[4.75rem]">0{i + 1}</p>
                  <h3 className="mt-1 text-[1.65rem] text-ivory!">{s.title}</h3>
                  <p className="mt-3 max-w-[34ch]">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
