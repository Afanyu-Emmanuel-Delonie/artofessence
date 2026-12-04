import Image from "next/image";
import Link from "next/link";

const highlights = [
  { label: "Proudly Based in Rwanda", value: "Kigali" },
  { label: "Houses Curated", value: "28+" },
  { label: "Fragrance Families", value: "4" },
];

export function BrandStory() {
  return (
    <section className="bg-ivory grid md:grid-cols-2 md:min-h-[85vh]">
      <div className="order-2 md:order-1 flex flex-col justify-center page-px py-16 md:py-24 gap-8">
        <div>
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-stone mb-3">
            Our Story
          </p>
          <h2 className="font-serif italic text-4xl md:text-5xl text-espresso leading-tight">
            Where Fragrance Becomes an Art
          </h2>
        </div>

        <p className="font-sans text-sm text-stone leading-relaxed max-w-md">
          Art of Essence is more than a perfume shop — it is Rwanda&rsquo;s home
          of niche fragrance, a boutique built for the curious and the
          discerning. Every bottle on our shelves is chosen for what it says,
          not just how it smells, bringing the world&rsquo;s rarest houses to
          Kigali.
        </p>

        <dl className="grid grid-cols-3 gap-6 max-w-md border-t border-champagne/60 pt-6">
          {highlights.map((item) => (
            <div key={item.label}>
              <dt className="font-serif italic text-2xl text-espresso">
                {item.value}
              </dt>
              <dd className="font-sans text-[10px] uppercase tracking-[0.1em] text-stone mt-1">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>

        <Link
          href="/boutique"
          className="mt-2 self-start font-sans text-[11px] uppercase tracking-[0.25em] border border-espresso/60 text-espresso px-8 py-3 hover:bg-espresso hover:text-ivory transition-all duration-500"
        >
          Visit the Boutique
        </Link>
      </div>

      <div className="order-1 md:order-2 relative h-[50vh] md:h-full overflow-hidden">
        <Image
          src="/images/editorial/boutique.jpg"
          alt="The Art of Essence boutique in Kigali"
          fill
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
    </section>
  );
}
