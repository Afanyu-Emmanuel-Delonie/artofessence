"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { houses } from "@/data/houses";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedHouse() {
  const house = houses.find((h) => h.featured);
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!imageRef.current || !sectionRef.current) return;

      gsap.to(imageRef.current, {
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  if (!house) return null;

  return (
    <section
      ref={sectionRef}
      className="bg-espresso text-ivory grid md:grid-cols-2 md:min-h-[90vh] overflow-hidden"
    >
      {/* Left: image, slow zoom on scroll */}
      <div className="relative h-[60vh] md:h-full overflow-hidden">
        <div ref={imageRef} className="absolute inset-0">
          <Image
            src={house.featuredImage ?? house.logo}
            alt={house.name}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </div>

      {/* Right: story */}
      <div className="flex flex-col justify-center page-px py-16 md:py-24 gap-6">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-champagne">
          House in Focus
        </p>
        <h2 className="font-serif italic text-4xl md:text-5xl">{house.name}</h2>
        <p className="font-sans text-sm text-ivory/70 max-w-md leading-relaxed">
          {house.story}
        </p>

        {house.signatures && house.signatures.length > 0 && (
          <ul className="flex flex-col divide-y divide-ivory/15 border-y border-ivory/15 max-w-md mt-2">
            {house.signatures.map((name) => (
              <li key={name} className="py-3 font-serif italic text-lg">
                {name}
              </li>
            ))}
          </ul>
        )}

        <Link
          href={`/houses/${house.slug}`}
          className="mt-4 self-start font-sans text-[11px] uppercase tracking-[0.25em] border border-champagne/60 px-8 py-3 hover:bg-champagne hover:text-espresso transition-all duration-500"
        >
          Discover the House
        </Link>
      </div>
    </section>
  );
}
