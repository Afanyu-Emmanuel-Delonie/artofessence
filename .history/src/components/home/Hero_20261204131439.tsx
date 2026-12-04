"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    src: "/images/hero/hero-1.png",
    headline: "The Art of Rare Scent",
    sub: "Rare ingredients. Timeless compositions. Crafted for those who seek the extraordinary.",
    cta: { label: "Explore Collection", href: "/shop" },
  },
  {
    src: "/images/hero/hero-2.png",
    headline: "Find Your Signature",
    sub: "Every fragrance tells a story. Discover the one that speaks yours.",
    cta: { label: "Take the Quiz", href: "/discover/consultation" },
  },
  {
    src: "/images/hero/hero-3.png",
    headline: "Curated from the World's Finest Houses",
    sub: "From Xerjoff to Clive Christian only the rarest make it to our shelves.",
    cta: { label: "Browse Houses", href: "/houses" },
  },
];

export function Hero() {
  const [current, setCurrent] = useState(0);

  const goTo = useCallback((index: number) => setCurrent(index), []);
  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-[70vh] md:h-screen 2xl:h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Slides — all stacked, crossfade via opacity */}
      {slides.map((s, i) => (
        <div
          key={s.src}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <Image
            src={s.src}
            alt={s.headline}
            fill
            className="object-cover"
            priority={i === 0}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content — crossfade per slide */}
      {slides.map((s, i) => (
        <div
          key={s.headline}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center text-ivory page-px gap-6 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0, pointerEvents: i === current ? "auto" : "none" }}
        >
          <h1 className="font-serif italic text-5xl md:text-7xl leading-tight max-w-3xl">
            {s.headline}
          </h1>
          <p className="font-sans text-sm tracking-widest text-white/80 max-w-sm">
            {s.sub}
          </p>
          <a
            href={s.cta.href}
            className="mt-4 font-sans text-[11px] uppercase tracking-[0.25em] border border-champagne/60 text-white px-8 py-3 hover:bg-champagne hover:text-espresso transition-all duration-500"
          >
            {s.cta.label}
          </a>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 z-20 text-white/60 hover:text-white transition-colors"
      >
        <ChevronLeft size={32} strokeWidth={1} />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 md:right-8 z-20 text-white/60 hover:text-white transition-colors"
      >
        <ChevronRight size={32} strokeWidth={1} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "bg-champagne w-6" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
