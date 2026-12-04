import { notFound } from "next/navigation";

import { houses } from "@/data/houses";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";

export const instant = false;

export default async function HousePage({ params }: PageProps<"/houses/[slug]">) {
  const { slug } = await params;
  const house = houses.find((h) => h.slug === slug);

  if (!house) {
    notFound();
  }

  return (
    <main className="page-px py-20">
      <h1 className="font-serif text-3xl">{house.name}</h1>
      <p>{house.story}</p>
      <ProductGrid products={products.filter((p) => p.houseSlug === slug)} />
    </main>
  );
}
