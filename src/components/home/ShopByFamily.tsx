import { scentFamilies } from "@/data/scent-families";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ShopByFamily() {
  return (
    <section className="px-6 py-20">
      <SectionHeading label="Explore" title="Shop by Scent Family" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {scentFamilies.map((family) => (
          <span key={family.slug}>{family.name}</span>
        ))}
      </div>
    </section>
  );
}
