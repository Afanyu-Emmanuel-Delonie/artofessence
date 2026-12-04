import Image from "next/image";
import Link from "next/link";
import { scentFamilies } from "@/data/scent-families";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ShopByFamily() {
  return (
    <section className="page-px py-20 bg-espresso">
      <div className="flex items-end justify-between mb-12">
        <SectionHeading label="Discover the best Collections" title="Shop by Scent Family" dark />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {scentFamilies.map((family) => (
          <Link
            key={family.slug}
            href={`/shop?family=${family.slug}`}
            className="group relative aspect-[3/4] overflow-hidden bg-champagne flex flex-col justify-end"
          >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent z-10" />

            {family.image && (
              <Image
                src={family.image}
                alt={family.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(min-width: 768px) 25vw, 50vw"
              />
            )}

            <div className="relative z-20 p-5 md:p-6">
              <h3 className="font-serif italic text-2xl md:text-3xl text-ivory mb-1">
                {family.name}
              </h3>
              <p className="font-sans text-[11px] text-ivory/70 leading-relaxed hidden md:block">
                {family.description}
              </p>
              <span className="mt-3 inline-block font-sans text-[10px] uppercase tracking-[0.2em] text-champagne border-b border-champagne/50 pb-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Discover the Collection
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
