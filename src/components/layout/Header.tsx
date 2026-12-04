"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Search } from "lucide-react";
import { useEffect, useState } from "react";

import { navigation } from "@/data/navigation";
import { useShop } from "@/lib/store";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { cart, wishlist, openDrawer } = useShop();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-8 left-0 right-0 z-40 w-full grid grid-cols-3 items-center page-px py-5 transition-all duration-500 ${
        scrolled
          ? "bg-white backdrop-blur-md border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      {/* Left: nav links */}
      <nav className="hidden md:flex gap-8">
        {navigation.map((group) =>
          group.href ? (
            <Link
              key={group.label}
              href={group.href}
              className={`font-sans text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                scrolled ? "text-espresso/60 hover:text-espresso" : "text-ivory/80 hover:text-ivory"
              }`}
            >
              {group.label}
            </Link>
          ) : (
            <span
              key={group.label}
              className={`font-sans text-[11px] uppercase tracking-[0.2em] cursor-default ${
                scrolled ? "text-espresso/60" : "text-ivory/80"
              }`}
            >
              {group.label}
            </span>
          )
        )}
      </nav>
      <MobileMenu scrolled={scrolled} />

      {/* Center: logo */}
      <Link href="/" className="flex justify-center">
        <Image
          src={scrolled ? "/logo/logo-black.png" : "/logo/logo-white.png"}
          alt="Art of Essence"
          width={1292}
          height={581}
          className="h-9 w-auto transition-opacity duration-500"
          priority
        />
      </Link>

      {/* Right: icons */}
      <div className="flex items-center justify-end gap-5">
        <button
          aria-label="Wishlist"
          onClick={() => openDrawer("wishlist")}
          className={`relative transition-colors duration-300 ${scrolled ? "text-espresso/70 hover:text-espresso" : "text-ivory/80 hover:text-ivory"}`}
        >
          <Heart size={20} strokeWidth={1.5} />
          {wishlist.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-3.5 h-3.5 rounded-full bg-bronze text-ivory text-[8px] leading-none">
              {wishlist.length}
            </span>
          )}
        </button>
        <button
          aria-label="Cart"
          onClick={() => openDrawer("cart")}
          className={`relative transition-colors duration-300 ${scrolled ? "text-espresso/70 hover:text-espresso" : "text-ivory/80 hover:text-ivory"}`}
        >
          <ShoppingBag size={20} strokeWidth={1.5} />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-3.5 h-3.5 rounded-full bg-bronze text-ivory text-[8px] leading-none">
              {cartCount}
            </span>
          )}
        </button>
        <button
          aria-label="Search"
          className={`transition-colors duration-300 ${scrolled ? "text-espresso/70 hover:text-espresso" : "text-ivory/80 hover:text-ivory"}`}
        >
          <Search size={20} strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}
