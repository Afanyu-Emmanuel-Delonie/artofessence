import Image from "next/image";
import Link from "next/link";

import { discoverySets } from "@/data/discovery-sets";

const steps = [
  {
    title: "Choose a set",
    description: "Pick the houses and notes that intrigue you most.",
  },
  {
    title: "Live with it",
    description: "Wear each miniature for a few days before deciding.",
  },
  {
    title: "Upgrade anytime",
    description: "Love one? We credit the set toward your full bottle.",
  },
];

export function DiscoverySets() {
  return (
    <section className="bg-white page-px py-16 md:py-20 grid md:grid-cols-2 gap-10 md:gap-16">
      {/* Left: copy + steps */}
      <div className="flex flex-col justify-center gap-8 min-w-0">
        <div>
          <h2 className="font-serif italic text-3xl md:text-5xl text-espresso leading-tight">
            Not sure yet? Discover first.
          </h2>
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-stone mt-3">
            Try Before You Commit
          </p>
        </div>

        <ol className="flex flex-col gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="font-serif italic text-xl text-bronze shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-sans text-xs uppercase tracking-[0.15em] text-espresso mb-1">
                  {step.title}
                </h3>
                <p className="font-sans text-sm text-stone leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Right: set cards */}
      <div className="flex flex-col divide-y divide-champagne/60 border-y border-champagne/60 min-w-0">
        {discoverySets.map((set) => (
          <div key={set.slug} className="flex gap-4 py-5 min-w-0">
            <div className="relative w-20 h-28 md:w-24 md:h-32 shrink-0 bg-linen overflow-hidden">
              <Image
                src={set.image}
                alt={set.name}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>

            <div className="flex flex-1 flex-col min-w-0">
              <h3 className="font-serif italic text-lg md:text-xl text-espresso truncate">{set.name}</h3>
              <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-stone mt-1">
                {set.size}
              </p>
              <p className="font-sans text-xs text-stone/90 leading-relaxed mt-2 line-clamp-2">
                {set.contents.join(" · ")}
              </p>

              <div className="flex items-center justify-between mt-auto pt-3">
                <span className="font-sans text-sm text-espresso">
                  RWF {set.price.toLocaleString()}
                </span>
                <Link
                  href={`/discover/discovery-sets?set=${set.slug}`}
                  className="font-sans text-[10px] uppercase tracking-[0.2em] text-bronze border-b border-bronze/50 pb-0.5 hover:text-espresso hover:border-espresso transition-colors duration-300 whitespace-nowrap"
                >
                  Shop Set
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
