"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Link from "next/link";

const link = "underline underline-offset-2 decoration-stone/40 hover:text-espresso hover:decoration-espresso transition-colors duration-300";

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "What is niche fragrance?",
    a: <>Niche fragrances are created by independent houses that prioritise artistry over mass appeal. They use rare ingredients, unconventional compositions and smaller production runs — made for those who wear scent as a form of self-expression. <Link href="/houses" className={link}>Explore the houses we carry.</Link></>,
  },
  {
    q: "How does a scent consultation work?",
    a: <>You sit one-on-one with one of our specialists — in our Kigali boutique or virtually. We explore your preferences, lifestyle and memories to guide you toward fragrances that feel truly yours. No pressure, no rush. <Link href="/discover/consultation" className={link}>Reserve your session.</Link></>,
  },
  {
    q: "Can I try before I buy?",
    a: <>Yes. Our discovery sets let you sample a curated selection of miniatures and live with each one before committing. If you fall in love, the cost of the set is credited toward your full bottle. <Link href="/discover/discovery-sets" className={link}>Browse discovery sets.</Link></>,
  },
  {
    q: "Do you ship outside Rwanda?",
    a: <>We currently offer free delivery across Rwanda. International shipping is available — reach out to us directly and we will arrange it for you. <Link href="/boutique" className={link}>Visit our boutique page.</Link></>,
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-white page-px py-20">
      <div className="mb-12 text-center">
        <h2 className="font-serif italic text-4xl md:text-5xl text-espresso">
          Questions
        </h2>
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-stone mt-3">
          Frequently Asked
        </p>
      </div>

      <div className="max-w-2xl mx-auto flex flex-col divide-y divide-champagne/60 border-y border-champagne/60">
        {faqs.map((faq, i) => (
          <div key={i}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between py-5 text-left gap-6"
            >
              <span className="font-serif italic text-lg text-espresso">{faq.q}</span>
              {open === i
                ? <Minus size={14} strokeWidth={1.5} className="shrink-0 text-stone" />
                : <Plus size={14} strokeWidth={1.5} className="shrink-0 text-stone" />
              }
            </button>
            {open === i && (
              <p className="font-sans text-sm text-stone leading-relaxed pb-5">
                {faq.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
