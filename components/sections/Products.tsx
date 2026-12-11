import { ProductCard } from "@/components/products/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { PRODUCTS } from "@/lib/products";

export function Products() {
  return (
    <section id="products" className="section pt-4!">
      <div className="wrap">
        <Reveal className="mb-12 lg:mb-16">
          <div className="grid items-end gap-6 lg:grid-cols-[1.6fr_1fr]">
            <h2>Essential Commodities. Dependable Supply.</h2>
            <p className="max-w-[46ch] text-lg text-muted">Explore the agricultural commodities we source and supply for wholesale and business requirements.</p>
          </div>
        </Reveal>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 0.1} className={p.wide ? "lg:col-span-2" : ""}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
