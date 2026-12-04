"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Search } from "lucide-react";
import { useEffect, useState } from "react";

import { navigation } from "@/data/navigation";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-8 left-0 right-0 z-40 w-full grid grid-cols-3 items-center px-10 py-5 transition-all duration-500 ${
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
      <MobileMenu />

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
          className={`transition-colors duration-300 ${scrolled ? "text-espresso/70 hover:text-espresso" : "text-ivory/80 hover:text-ivory"}`}
        >
          <Heart size={20} strokeWidth={1.5} />
        </button>
        <Link
          href="/shop"
          aria-label="Shop"
          className={`transition-colors duration-300 ${scrolled ? "text-espresso/70 hover:text-espresso" : "text-ivory/80 hover:text-ivory"}`}
        >
          <ShoppingBag size={20} strokeWidth={1.5} />
        </Link>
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
