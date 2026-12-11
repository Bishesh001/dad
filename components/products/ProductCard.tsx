import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { enquiryHref, type Product } from "@/lib/products";

export function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link href={enquiryHref(p.name)} className="group flex h-full flex-col rounded-card">
      <div className="relative h-72 overflow-hidden rounded-card bg-cream lg:h-[23rem]">
        <Image
          src={p.image}
          alt={p.alt}
          fill
          sizes={`(min-width: 1024px) ${p.wide ? "50vw" : "25vw"}, (min-width: 640px) 50vw, 100vw`}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex grow flex-col border-b border-line pb-5 pt-5 transition-colors duration-500 group-hover:border-forest">
        <h3 className="text-[1.75rem]">{p.name}</h3>
        <p className="mt-2 max-w-[46ch] grow text-muted">{p.description}</p>
        <span className="mt-4 inline-flex items-center gap-2 font-semibold text-forest">
          Wholesale Enquiry <ArrowRight size={18} aria-hidden className="transition-transform duration-500 ease-out group-hover:translate-x-2" />
        </span>
      </div>
    </Link>
  );
}
