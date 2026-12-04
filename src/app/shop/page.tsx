import { products } from "@/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";

// TODO: gender, concentration, scent family filters
export default function ShopPage() {
  return (
    <main className="page-px py-20">
      <h1 className="font-serif text-3xl">Shop</h1>
      <ProductGrid products={products} />
    </main>
  );
}
