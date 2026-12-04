"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import type { House, NavGroup } from "@/types";

export function NavPanel({
  group,
  houses,
  onClose,
}: {
  group: NavGroup | undefined;
  houses: House[];
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!group || !panelRef.current) return;
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
      );
    },
    { dependencies: [group?.label], revertOnUpdate: true }
  );

  if (!group) return null;

  const stay = (e: React.MouseEvent) => {
    e.preventDefault();
    onClose();
  };

  return (
    <div className="absolute top-full left-0 right-0 z-50">
      <div ref={panelRef} className="page-px pb-10">
        {group.type === "mega" && (
          <div className="bg-white border border-champagne/60 shadow-xl p-10 flex gap-16">
            <div className="flex gap-16 flex-1">
              {group.columns?.map((col) => (
                <div key={col.heading}>
                  <p className="font-sans text-[10px] uppercase tracking-[0.15em] text-stone mb-4">
                    {col.heading}
                  </p>
                  <ul className="flex flex-col gap-3">
                    {col.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={stay}
                          className="font-sans text-sm text-espresso hover:text-bronze transition-colors duration-300"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {group.promo && (
              <Link
                href={group.promo.href}
                onClick={stay}
                className="group/promo relative block w-56 shrink-0 overflow-hidden"
              >
                <Image
                  src={group.promo.image}
                  alt={group.promo.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover/promo:scale-105"
                  sizes="224px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="font-sans text-[10px] uppercase tracking-[0.15em] text-champagne">
                    {group.promo.label}
                  </p>
                  <p className="font-serif italic text-lg text-ivory">{group.promo.title}</p>
                </div>
              </Link>
            )}
          </div>
        )}

        {group.type === "houses" && (
          <div className="bg-white border border-champagne/60 shadow-xl p-10 w-fit">
            <div className="grid grid-cols-4 gap-x-10 gap-y-2">
              {houses.map((house) => (
                <Link
                  key={house.slug}
                  href={`/houses/${house.slug}`}
                  onClick={stay}
                  className="font-sans text-sm text-espresso hover:text-bronze transition-colors duration-300 py-1"
                >
                  {house.name}
                </Link>
              ))}
            </div>
            <Link
              href="/houses"
              onClick={stay}
              className="mt-6 inline-block font-sans text-[11px] uppercase tracking-[0.2em] text-bronze border-b border-bronze/50 pb-0.5 hover:text-espresso hover:border-espresso transition-colors duration-300"
            >
              View All Houses
            </Link>
          </div>
        )}

        {group.type === "simple" && group.links && (
          <div className="bg-white border border-champagne/60 shadow-xl p-6 w-56 flex flex-col">
            {group.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={stay}
                className="font-sans text-sm text-espresso hover:text-bronze transition-colors duration-300 py-2"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
