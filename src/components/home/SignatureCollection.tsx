import { products } from "@/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function SignatureCollection() {
  return (
    <section className="py-24 bg-white">
      <div className="flex items-end justify-between mb-12 page-px">
        <SectionHeading label="Curated for You" title="Signature Collection" />
        <a href="/shop" className="font-sans text-[11px] uppercase tracking-[0.2em] text-stone hover:text-espresso transition-colors duration-300 border-b border-stone/40 pb-0.5">
          View All
        </a>
      </div>
      <ProductGrid products={products.filter((p) => p.featured)} />
    </section>
  );
}
