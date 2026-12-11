import { Suspense } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PHONES, WHATSAPP_URL } from "@/lib/constants";

export function ContactSection() {
  return (
    <section id="contact" className="section bg-cream">
      <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2>Let&apos;s Talk Business.</h2>
          <p className="mt-6 max-w-[48ch] text-lg">Looking for agricultural commodities in bulk? Contact Jai Baishno Devi Traders to discuss product availability, quantities, and wholesale requirements.</p>
          <ul className="mt-10">
            {PHONES.map((p) => (
              <li key={p.tel} className="border-b border-line first:border-t">
                <a href={`tel:${p.tel}`} className="flex items-center gap-4 py-4 font-serif text-2xl text-forest transition-colors hover:text-olive sm:text-3xl">
                  <Phone size={22} strokeWidth={1.6} aria-hidden /> {p.display}
                </a>
              </li>
            ))}
          </ul>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn mt-8"><MessageCircle size={20} aria-hidden /> Chat on WhatsApp</a>
        </div>
        <div className="rounded-card border border-line bg-ivory p-6 sm:p-10">
          <Suspense fallback={<div className="min-h-[46rem]" />}><EnquiryForm /></Suspense>
        </div>
      </div>
    </section>
  );
}
