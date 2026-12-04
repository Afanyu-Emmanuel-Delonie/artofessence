import { notFound } from "next/navigation";

import { products } from "@/data/products";

export const instant = false;

// TODO: notes, sizes, add to cart
export default async function ProductPage({ params }: PageProps<"/product/[handle]">) {
  const { handle } = await params;
  const product = products.find((p) => p.handle === handle);

  if (!product) {
    notFound();
  }

  return (
    <main className="page-px py-20">
      <h1 className="font-serif text-3xl">{product.name}</h1>
    </main>
  );
}
