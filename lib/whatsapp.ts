import { SITE, WHATSAPP_URL } from "./constants.ts";
import type { Enquiry } from "./validation.ts";

export function enquiryUrl(e: Enquiry) {
  const text = [
    `Wholesale enquiry for ${SITE.name}`,
    "",
    `Name: ${e.name}`,
    ...(e.business ? [`Business: ${e.business}`] : []),
    `Phone: ${e.phone}`,
    `Product: ${e.product}`,
    `Quantity: ${e.quantity}`,
    "",
    e.message,
  ].join("\n");
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}
