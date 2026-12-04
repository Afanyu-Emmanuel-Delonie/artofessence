"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

import type { Product } from "@/types";

export interface CartItem {
  product: Product;
  quantity: number;
}

type DrawerView = "cart" | "wishlist" | null;

interface ShopContextValue {
  cart: CartItem[];
  wishlist: Product[];
  drawer: DrawerView;
  addToCart: (product: Product) => void;
  removeFromCart: (handle: string) => void;
  updateQuantity: (handle: string, quantity: number) => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (handle: string) => boolean;
  isInCart: (handle: string) => boolean;
  openDrawer: (view: DrawerView) => void;
  closeDrawer: () => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [drawer, setDrawer] = useState<DrawerView>(null);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.handle === product.handle);
      if (existing) {
        return prev.map((item) =>
          item.product.handle === product.handle
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      setDrawer("cart");
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (handle: string) => {
    setCart((prev) => prev.filter((item) => item.product.handle !== handle));
  };

  const updateQuantity = (handle: string, quantity: number) => {
    if (quantity < 1) return removeFromCart(handle);
    setCart((prev) => prev.map((item) =>
      item.product.handle === handle ? { ...item, quantity } : item
    ));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.handle === product.handle);
      return exists
        ? prev.filter((p) => p.handle !== product.handle)
        : [...prev, product];
    });
    setDrawer("wishlist");
  };

  const isWishlisted = (handle: string) => wishlist.some((p) => p.handle === handle);
  const isInCart = (handle: string) => cart.some((item) => item.product.handle === handle);

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        drawer,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        isWishlisted,
        isInCart,
        openDrawer: setDrawer,
        closeDrawer: () => setDrawer(null),
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within a ShopProvider");
  return ctx;
}
