"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Search, X } from "lucide-react";
import { useEffect, useState, useRef } from "react";

import { navigation } from "@/data/navigation";
import { houses } from "@/data/houses";
import { products } from "@/data/products";
import { useShop } from "@/lib/store";
import { MobileMenu } from "./MobileMenu";
import { NavPanel } from "./NavPanel";

const sortedHouses = [...houses].sort((a, b) => a.name.localeCompare(b.name));

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { cart, wishlist, openDrawer } = useShop();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 100);
    else setQuery("");
  }, [searchOpen]);

  const results = query.trim().length > 1
    ? products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.houseSlug.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : [];

  const activeGroup = navigation.find((g) => g.label === openLabel);
  const dark = scrolled || Boolean(openLabel);
  const linkClass = `font-sans text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
    dark ? "text-espresso/60 hover:text-espresso" : "text-ivory/80 hover:text-ivory"
  }`;

  return (
    <>
    <header
      onMouseLeave={() => setOpenLabel(null)}
      className={`fixed top-8 left-0 right-0 z-40 w-full transition-all duration-500 ${
        scrolled
          ? "bg-white backdrop-blur-md border-b border-gray-100"
          : dark
            ? "bg-white"
            : "bg-transparent"
      }`}
    >
      <div className="grid grid-cols-3 items-center page-px py-5">
        {/* Left: nav links */}
        <nav className="hidden md:flex gap-8">
          {navigation.map((group) => {
            const hasDropdown = Boolean(group.columns || group.links || group.type === "houses");
            return (
              <div
                key={group.label}
                onMouseEnter={() => setOpenLabel(hasDropdown ? group.label : null)}
                onFocus={() => setOpenLabel(hasDropdown ? group.label : null)}
              >
                <Link
                  href={group.href ?? "#"}
                  onClick={(e) => e.preventDefault()}
                  className={linkClass}
                >
                  {group.label}
                </Link>
              </div>
            );
          })}
        </nav>
        <MobileMenu scrolled={scrolled} />

        {/* Center: logo */}
        <Link href="/" className="flex justify-center">
          <Image
            src={dark ? "/logo/logo-black.png" : "/logo/logo-white.png"}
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
            className={`relative transition-colors duration-300 ${dark ? "text-espresso/70 hover:text-espresso" : "text-ivory/80 hover:text-ivory"}`}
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
            className={`relative transition-colors duration-300 ${dark ? "text-espresso/70 hover:text-espresso" : "text-ivory/80 hover:text-ivory"}`}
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
            onClick={() => setSearchOpen(true)}
            className={`transition-colors duration-300 ${dark ? "text-espresso/70 hover:text-espresso" : "text-ivory/80 hover:text-ivory"}`}
          >
            <Search size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <NavPanel group={activeGroup} houses={sortedHouses} onClose={() => setOpenLabel(null)} />
    </header>

    {/* Search overlay */}
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        searchOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="absolute inset-0 bg-espresso/60" onClick={() => setSearchOpen(false)} />
      <div className={`absolute top-0 left-0 right-0 bg-white transition-transform duration-500 ${
        searchOpen ? "translate-y-0" : "-translate-y-full"
      }`}>
        <div className="page-px py-6 flex items-center gap-4 border-b border-champagne/60">
          <Search size={18} strokeWidth={1.5} className="text-stone shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fragrances, houses…"
            className="flex-1 font-sans text-sm text-espresso placeholder:text-stone/50 outline-none bg-transparent"
          />
          <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="text-stone hover:text-espresso">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {results.length > 0 && (
          <ul className="page-px py-4 flex flex-col divide-y divide-champagne/40 max-h-[60vh] overflow-y-auto">
            {results.map((p) => (
              <li key={p.handle}>
                <Link
                  href={`/product/${p.handle}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-4 py-3 hover:bg-linen/50 transition-colors duration-200"
                >
                  <div className="relative w-10 h-14 bg-linen shrink-0 overflow-hidden">
                    <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="40px" />
                  </div>
                  <div>
                    <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-stone">{p.houseSlug.replace(/-/g, " ")}</p>
                    <p className="font-serif italic text-base text-espresso">{p.name}</p>
                    <p className="font-sans text-xs text-stone mt-0.5">RWF {p.sizes[0]?.price.toLocaleString()}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {query.trim().length > 1 && results.length === 0 && (
          <p className="page-px py-6 font-sans text-sm text-stone">No results for &ldquo;{query}&rdquo;</p>
        )}
      </div>
    </div>
    </>
  );
}
