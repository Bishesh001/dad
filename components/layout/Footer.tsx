import Link from "next/link";
import { WheatField } from "@/components/3d/WheatField";
import { Logo } from "@/components/ui/Logo";
import { NAV, PHONES, SITE, WHATSAPP_URL } from "@/lib/constants";
import { enquiryHref, PRODUCTS } from "@/lib/products";

const heading = "font-sans! text-base! font-bold! tracking-normal! text-wheat!";

export function Footer() {
  const columns = [
    { title: "Explore", links: NAV },
    { title: "Products", links: PRODUCTS.map((p) => ({ label: p.name, href: enquiryHref(p.name) })) },
  ];
  return (
    <footer className="bg-forest text-on-dark">
      <div className="relative h-[34rem] overflow-hidden lg:h-[44rem]">
        <WheatField />
        <div className="wrap relative pt-16 lg:pt-24">
          <p className="max-w-[18ch] text-balance font-serif text-[clamp(2.5rem,7vw,5.5rem)] leading-none tracking-[-0.02em] text-forest">{SITE.tagline}</p>
        </div>
      </div>
      <div className="wrap pb-8 pt-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-[38ch]">Connecting agricultural sources with businesses and industries through dependable wholesale supply.</p>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className={heading}>{c.title}</h2>
              <ul className="mt-3">
                {c.links.map((l) => <li key={l.label} className="py-1"><Link href={l.href} className="link hover:text-ivory">{l.label}</Link></li>)}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className={heading}>Contact</h2>
            <ul className="mt-3 tabular-nums">
              {PHONES.map((p) => <li key={p.tel} className="py-1"><a href={`tel:${p.tel}`} className="link hover:text-ivory">{p.display}</a></li>)}
              <li className="py-1"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link hover:text-ivory">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
