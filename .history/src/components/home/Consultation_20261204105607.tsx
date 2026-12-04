import Image from "next/image";
import Link from "next/link";

export function Consultation() {
  return (
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
      <Image
        src="/images/editorial/boutique.jpg"
        alt="Art of Essence boutique"
        fill
        className="object-cover"
        sizes="100vw"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-espresso/50" />

      {/* Content */}
      <div className="relative z-10 page-px pb-16 md:pb-20 flex flex-col items-center text-center w-full gap-6">
        <div>
          <h2 className="font-serif italic text-4xl md:text-6xl text-ivory leading-tight">
            Find Your Signature.
          </h2>
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-champagne mt-3">
            Sit with our specialists. Discover what moves you.
          </p>
        </div>

        <Link
          href="/discover/consultation"
          className="font-sans text-[11px] uppercase tracking-[0.25em] border border-ivory/60 text-ivory px-10 py-4 hover:bg-ivory hover:text-espresso transition-all duration-500"
        >
          Book Consultation
        </Link>
      </div>
    </section>
  );
}
