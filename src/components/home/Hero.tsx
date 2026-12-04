import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-[70vh] md:h-screen 2xl:h-[80vh] flex items-center justify-center overflow-hidden">
      <Image
        src="/images/hero/hero-1.jpg"
        alt="Art of Essence"
        fill
        className="object-cover"
        sizes="100vw"
        priority
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 text-center text-ivory page-px flex flex-col items-center gap-6">
        <h1 className="font-serif italic text-5xl md:text-7xl leading-tight">
          The Art of Rare Scent
        </h1>
        <p className="font-sans text-sm tracking-widest text-white/80 max-w-sm">
          Thirty of the world&apos;s most exceptional perfume houses, chosen for you in Kigali.
        </p>
        <a
          href="/shop"
          className="mt-4 font-sans text-[11px] uppercase tracking-[0.25em] border border-champagne/60 text-white px-8 py-3 hover:bg-champagne hover:text-espresso transition-all duration-500"
        >
          Explore Collection
        </a>
      </div>
    </section>
  );
}
