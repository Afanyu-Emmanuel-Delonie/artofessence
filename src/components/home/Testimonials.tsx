"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const scrollTo = (i: number) => {
    if (!ref.current) return;
    const card = ref.current.children[i] as HTMLElement;
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    setCurrent(i);
  };

  return (
    <section className="bg-white py-20">
      <div className="mb-12 page-px">
        <h2 className="font-serif italic text-4xl md:text-5xl text-espresso">
          What Our Customers Say
        </h2>
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-stone mt-3">
          Trusted
        </p>
      </div>

      {/* Scrollable row: stays inside the page margin on both sides */}
      <div className="overflow-hidden">
        <div
          ref={ref}
          className="flex overflow-x-auto gap-4 pb-2 [scrollbar-width:none] pl-[var(--page-gutter)] pr-[var(--page-gutter)] [--cols:1] md:[--cols:3] [&>*]:shrink-0 [&>*]:w-[calc((100vw-var(--page-gutter)*2-(var(--cols)-1)*1rem)/var(--cols))]"
        >
          {testimonials.map((t) => (
            <div key={t.id} className="flex flex-col gap-6 border border-champagne/60 p-8">
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-gold text-xs">★</span>
                ))}
              </div>

              <p className="font-serif italic text-lg text-espresso leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="border-t border-champagne/60 pt-5">
                <p className="font-sans text-xs uppercase tracking-[0.15em] text-espresso">{t.name}</p>
                {t.location && (
                  <p className="font-sans text-[11px] text-stone mt-0.5">{t.location}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => scrollTo(Math.max(current - 1, 0))}
          aria-label="Previous"
          className="bg-white/60 border border-espresso/20 p-2 hover:bg-espresso hover:text-ivory hover:border-espresso transition-all duration-300"
        >
          <ChevronLeft size={18} strokeWidth={1.5} />
        </button>

        <button
          onClick={() => scrollTo(Math.min(current + 1, testimonials.length - 1))}
          aria-label="Next"
          className="bg-white/60 border border-espresso/20 p-2 hover:bg-espresso hover:text-ivory hover:border-espresso transition-all duration-300"
        >
          <ChevronRight size={18} strokeWidth={1.5} />
        </button>
      </div>
    </section>
  );
}
