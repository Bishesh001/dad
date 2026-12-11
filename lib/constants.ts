export const SITE = {
  name: "Jai Baishno Devi Traders",
  tagline: "From the Fields to the Industries.",
  // Accepts a blank setting or one without https://, either of which would otherwise crash the build. Vercel supplies its own address.
  url: `https://${(process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.VERCEL_PROJECT_PRODUCTION_URL || "example.com").replace(/^https?:\/\//, "").replace(/\/+$/, "")}`,
  title: "Jai Baishno Devi Traders | Agricultural Wholesale Supplier",
  description:
    "Jai Baishno Devi Traders connects agricultural producers with businesses through wholesale supply of wheat, flax seeds, mustard seeds, paddy, rice, lentils, and other agricultural commodities.",
};

export const PHONES = [
  { display: "+977 9857022019", tel: "+9779857022019" },
  { display: "+977 9857080409", tel: "+9779857080409" },
  // VERIFY BEFORE LAUNCH: looks like a 078 landline; international dialling drops the leading 0.
  { display: "+977 078400006", tel: "+97778400006" },
];

export const WHATSAPP_NUMBER = "9779857022019";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const NAV = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Products", href: "/#products" },
  { label: "Our Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];
