"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products }: { products: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    ref.current?.scrollBy({ left: dir === "left" ? -300 : 300, behavior: "smooth" });
  };

  return (
    <div className="overflow-hidden">
      {/* Scrollable row: left-aligned to page margin, bleeds right */}
      <div ref={ref} className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] pl-[var(--page-gutter)]">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => scroll("left")}
          aria-label="Scroll left"
          className="bg-white/60 border border-espresso/20 p-2 hover:bg-espresso hover:text-ivory hover:border-espresso transition-all duration-300"
        >
          <ChevronLeft size={18} strokeWidth={1.5} />
        </button>
        <button
          onClick={() => scroll("right")}
          aria-label="Scroll right"
          className="bg-white/60 border border-espresso/20 p-2 hover:bg-espresso hover:text-ivory hover:border-espresso transition-all duration-300"
        >
          <ChevronRight size={18} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
