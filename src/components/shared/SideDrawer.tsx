"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Heart, Trash2 } from "lucide-react";

import { useShop } from "@/lib/store";

export function SideDrawer() {
  const { drawer, closeDrawer, cart, wishlist, removeFromCart, toggleWishlist } = useShop();

  const open = drawer !== null;
  const cartTotal = cart.reduce((sum, item) => sum + item.product.sizes[0].price * item.quantity, 0);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-espresso/50"
        onClick={closeDrawer}
      />

      {/* Panel */}
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-sm bg-white flex flex-col transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between page-px py-6 border-b border-champagne/60">
          <h2 className="font-serif italic text-xl text-espresso">
            {drawer === "wishlist" ? "Wishlist" : "Your Cart"}
          </h2>
          <button aria-label="Close" onClick={closeDrawer} className="text-stone hover:text-espresso">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto page-px py-6">
          {drawer === "wishlist" ? (
            wishlist.length === 0 ? (
              <p className="font-sans text-sm text-stone">Your wishlist is empty.</p>
            ) : (
              <ul className="flex flex-col gap-6">
                {wishlist.map((product) => (
                  <li key={product.handle} className="flex gap-4">
                    <Link href={`/product/${product.handle}`} onClick={closeDrawer} className="relative w-16 h-20 bg-linen shrink-0">
                      <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="64px" />
                    </Link>
                    <div className="flex-1">
                      <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-stone mb-0.5">
                        {product.houseSlug.replace(/-/g, " ")}
                      </p>
                      <h3 className="font-serif italic text-base text-espresso">{product.name}</h3>
                      <p className="font-sans text-xs text-stone mt-1">
                        RWF {product.sizes[0]?.price.toLocaleString()}
                      </p>
                    </div>
                    <button
                      aria-label="Remove from wishlist"
                      onClick={() => toggleWishlist(product)}
                      className="text-garnet hover:text-stone self-start"
                    >
                      <Heart size={16} strokeWidth={1.5} fill="currentColor" />
                    </button>
                  </li>
                ))}
              </ul>
            )
          ) : cart.length === 0 ? (
            <p className="font-sans text-sm text-stone">Your cart is empty.</p>
          ) : (
            <ul className="flex flex-col gap-6">
              {cart.map((item) => (
                <li key={item.product.handle} className="flex gap-4">
                  <Link href={`/product/${item.product.handle}`} onClick={closeDrawer} className="relative w-16 h-20 bg-linen shrink-0">
                    <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="64px" />
                  </Link>
                  <div className="flex-1">
                    <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-stone mb-0.5">
                      {item.product.houseSlug.replace(/-/g, " ")}
                    </p>
                    <h3 className="font-serif italic text-base text-espresso">{item.product.name}</h3>
                    <p className="font-sans text-xs text-stone mt-1">
                      Qty {item.quantity} &middot; RWF {item.product.sizes[0]?.price.toLocaleString()}
                    </p>
                  </div>
                  <button
                    aria-label="Remove from cart"
                    onClick={() => removeFromCart(item.product.handle)}
                    className="text-stone hover:text-garnet self-start"
                  >
                    <Trash2 size={16} strokeWidth={1.5} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {drawer === "cart" && cart.length > 0 && (
          <div className="page-px py-6 border-t border-champagne/60">
            <div className="flex items-center justify-between mb-4">
              <span className="font-sans text-xs uppercase tracking-[0.15em] text-stone">Total</span>
              <span className="font-serif text-lg text-espresso">RWF {cartTotal.toLocaleString()}</span>
            </div>
            <button className="w-full bg-espresso text-ivory py-3 font-sans text-[11px] uppercase tracking-[0.2em] hover:bg-bronze transition-colors duration-300">
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
