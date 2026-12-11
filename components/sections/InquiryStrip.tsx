import { MessageCircle, Phone } from "lucide-react";
import { PHONES, WHATSAPP_URL } from "@/lib/constants";

export function InquiryStrip() {
  return (
    <aside aria-label="Pricing and inquiries" className="border-y border-line bg-cream">
      <div className="wrap grid items-center gap-x-12 gap-y-6 py-7 lg:grid-cols-[1fr_auto] lg:py-6">
        <div>
          <h2 className="text-2xl! tracking-[0.02em]!">PRICING &amp; INQUIRIES</h2>
          <p className="mt-1.5 max-w-[64ch] text-muted">For product pricing, bulk orders, availability, and further information, please contact us directly.</p>
        </div>
        <div className="lg:border-l lg:border-line lg:pl-12">
          <p className="font-bold text-forest">Call or WhatsApp us for inquiries and orders.</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
            {PHONES.slice(0, 2).map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="flex min-h-11 items-center gap-2 font-semibold tabular-nums text-forest">
                <Phone size={18} aria-hidden className="text-terracotta" /> <span className="link">{p.display}</span>
              </a>
            ))}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn min-h-11! py-2!"><MessageCircle size={18} aria-hidden /> WhatsApp</a>
          </div>
        </div>
      </div>
    </aside>
  );
}
