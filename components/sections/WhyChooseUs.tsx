import { Handshake, HandCoins, Layers, Package, Sprout, Waypoints } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const VALUES = [
  { icon: Sprout, title: "Farm-Sourced Commodities", text: "Grains, seeds and pulses that begin in farming regions." },
  { icon: Package, title: "Wholesale-Focused Supply", text: "Built around bulk quantities and commercial requirements." },
  { icon: HandCoins, title: "Competitive Pricing", text: "Wholesale rates discussed for the quantity you need." },
  { icon: Waypoints, title: "Business-to-Business Coordination", text: "A link between agricultural producers and commercial buyers." },
  { icon: Layers, title: "Multiple Agricultural Products", text: "Wheat, seeds, paddy, rice and pulses through one supplier." },
  { icon: Handshake, title: "Relationship-Driven Trading", text: "Clear communication and dealings meant to last." },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section bg-cream">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-24">
        <Reveal className="self-start lg:sticky lg:top-32"><h2 className="max-w-[13ch]">A Trading Partner Built on Agricultural Connections.</h2></Reveal>
        <ul>
          {VALUES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="group border-b border-line first:border-t">
              <Reveal>
                <div className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1 py-6 sm:grid-cols-[3rem_1fr_1fr] sm:items-center">
                  <Icon size={28} strokeWidth={1.6} aria-hidden className="text-olive transition-colors duration-300 group-hover:text-terracotta" />
                  <h3 className="text-2xl leading-tight!">{title}</h3>
                  <p className="col-start-2 text-muted sm:col-start-3">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
