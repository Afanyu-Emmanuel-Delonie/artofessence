"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative flex-shrink-0 w-56">
      {/* Image */}
      <Link href={`/product/${product.handle}`} className="block">
        <div className="relative aspect-[3/4] bg-linen overflow-hidden mb-3">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="224px"
          />

          {/* Hover actions overlay */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-3 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-espresso/60 to-transparent">
            <button
              aria-label="Add to cart"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-2 bg-white text-espresso px-4 py-2 text-[10px] uppercase tracking-[0.15em] font-sans hover:bg-gold transition-colors duration-300"
            >
              <ShoppingBag size={12} strokeWidth={1.5} />
              Add to Cart
            </button>
            <button
              aria-label="Wishlist"
              onClick={(e) => e.preventDefault()}
              className="p-2 bg-white/90 text-stone hover:text-garnet transition-colors duration-300"
            >
              <Heart size={14} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-stone mb-0.5">
          {product.houseSlug.replace(/-/g, " ")}
        </p>
        <h3 className="font-serif italic text-base text-espresso group-hover:text-bronze transition-colors duration-300 leading-tight">
          {product.name}
        </h3>
      </Link>

      {/* Sizes & price */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex gap-1.5 flex-wrap">
          {product.sizes.map((s) => (
            <span key={s.ml} className="font-sans text-[9px] uppercase tracking-wider border border-champagne px-2 py-0.5 text-stone">
              {s.ml}ml
            </span>
          ))}
        </div>
        <p className="font-sans text-xs text-espresso">
          RWF {product.sizes[0]?.price.toLocaleString()}
        </p>
      </div>
    </div>
  );
}
