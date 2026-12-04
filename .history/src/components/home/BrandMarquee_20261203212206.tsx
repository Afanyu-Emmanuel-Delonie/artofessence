"use client";

import Image from "next/image";
import Link from "next/link";

import { houses } from "@/data/houses";

export function BrandMarquee() {
  return (
    <section className="border-y border-gray-100 bg-white py-10 overflow-hidden">
      <p className="text-center font-sans text-[11px] uppercase tracking-[0.25em] text-stone mb-8">
        Brands Available in Our Store
      </p>
      <div className="flex gap-12 w-max animate-marquee">
        {[...houses, ...houses].map((house, i) => (
          <Link
            key={`${house.slug}-${i}`}
            href={`/houses/${house.slug}`}
            className="relative h-12 w-28 shrink-0 grayscale opacity-60 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
          >
            <Image
              src={house.logo}
              alt={house.name}
              fill
              className="object-contain"
              sizes="112px"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
