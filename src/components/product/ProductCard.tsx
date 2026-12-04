"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
import type { Product } from "@/types";
import { useShop } from "@/lib/store";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, isInCart } = useShop();
  const wishlisted = isWishlisted(product.handle);
  const inCart = isInCart(product.handle);

  return (
    <div className="group relative flex-shrink-0 w-[45vw] sm:w-64 md:w-56">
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

          {/* Actions overlay: always visible on mobile, hover on desktop */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-3 py-3 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-espresso/60 to-transparent">
            <button
              aria-label={inCart ? "Added to cart" : "Add to cart"}
              onClick={(e) => {
                e.preventDefault();
                addToCart(product);
              }}
              className={`flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-[0.15em] font-sans transition-colors duration-300 ${
                inCart ? "bg-sage text-ivory" : "bg-white text-espresso hover:bg-gold"
              }`}
            >
              {inCart ? <Check size={12} strokeWidth={1.5} /> : <ShoppingBag size={12} strokeWidth={1.5} />}
              {inCart ? "Added to Cart" : "Add to Cart"}
            </button>
            {!inCart && (
              <button
                aria-label="Wishlist"
                onClick={(e) => {
                  e.preventDefault();
                  toggleWishlist(product);
                }}
                className={`p-2 bg-white/90 transition-colors duration-300 ${wishlisted ? "text-garnet" : "text-stone hover:text-garnet"}`}
              >
                <Heart size={14} strokeWidth={1.5} fill={wishlisted ? "currentColor" : "none"} />
              </button>
            )}
          </div>
        </div>

        <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-stone mb-0.5 text-center">
          {product.houseSlug.replace(/-/g, " ")}
        </p>
        <h3 className="font-serif italic text-base text-espresso group-hover:text-bronze transition-colors duration-300 leading-tight text-center">
          {product.name}
        </h3>
      </Link>

      {/* Price */}
      <p className="font-sans text-xs text-espresso mt-2 text-center">
        RWF {product.sizes[0]?.price.toLocaleString()}
      </p>
    </div>
  );
}
