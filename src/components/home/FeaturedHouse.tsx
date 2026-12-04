import { houses } from "@/data/houses";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function FeaturedHouse() {
  const house = houses.find((h) => h.featured);

  return (
    <section className="px-6 py-20">
      <SectionHeading label="Featured House" title={house?.name ?? "Coming soon"} />
    </section>
  );
}
