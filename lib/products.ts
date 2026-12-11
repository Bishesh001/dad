export type Product = { name: string; image: string; alt: string; description: string; wide?: boolean };

export const PRODUCTS: Product[] = [
  { name: "Wheat", image: "/images/wheat.jpg", alt: "Ripe golden wheat ears standing in a field", description: "An essential agricultural grain supplied for wholesale and commercial requirements.", wide: true },
  { name: "Flax Seeds", image: "/images/flax-seeds.jpg", alt: "Wooden bowl heaped with brown flax seeds", description: "Carefully sourced flax seeds for businesses requiring quality agricultural seed commodities." },
  { name: "Mustard Seeds", image: "/images/mustard-seeds.jpg", alt: "Bowl of yellow mustard seeds on a bed of mustard seeds", description: "Mustard seeds supplied for food processing, trading, and other commercial applications." },
  { name: "Paddy", image: "/images/paddy.jpg", alt: "Hand holding a freshly harvested bunch of paddy", description: "Raw harvested paddy sourced for rice processing and wholesale requirements." },
  { name: "Rice", image: "/images/rice.jpg", alt: "Bowl of long-grain white rice seen from above", description: "Rice supplied for wholesale distribution and business requirements." },
  { name: "Lentils & Pulses", image: "/images/lentils.jpg", alt: "Many varieties of lentils and pulses in round bowls", description: "A range of lentils and pulses sourced for bulk supply and commercial use.", wide: true },
];

export const PRODUCT_OPTIONS = [...PRODUCTS.map((p) => p.name), "Multiple Products", "Other"];

export const enquiryHref = (name: string) => `/?product=${encodeURIComponent(name)}#contact`;
