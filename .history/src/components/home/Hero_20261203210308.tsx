import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center">
      {/* Hero image */}
      <Image
        src="/images/hero/image.png"
        alt="Art of Essence"
        fill
        className="object-cover"
        priority
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-espresso/70" />

      {/* Content */}
      <div className="relative z-10 text-center text-ivory px-6 flex flex-col items-center gap-6">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-champagne">
          Luxury Fragrances
        </p>
        <h1 className="font-serif italic text-5xl md:text-7xl leading-tight">
          The Art of Essence
        </h1>
        <p className="font-sans text-sm tracking-widest text-champagne/80 max-w-sm">
          Rare ingredients. Timeless compositions. Crafted for those who seek the extraordinary.
        </p>
        <a
          href="/shop"
          className="mt-4 font-sans text-[11px] uppercase tracking-[0.25em] border border-champagne/60 text-champagne px-8 py-3 hover:bg-champagne hover:text-espresso transition-all duration-500"
        >
          Explore Collection
        </a>
      </div>
    </section>
  );
}
