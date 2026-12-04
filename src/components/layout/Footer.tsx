"use cache";

import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { footerColumns, contactInfo } from "@/data/footer";

const legalLinks = [
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Shipping Policy", href: "/policies/shipping" },
  { label: "Refund Policy", href: "/policies/refund" },
  { label: "Terms of Service", href: "/policies/terms" },
  { label: "Contact Information", href: "/policies/contact" },
];

export async function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full overflow-hidden bg-espresso text-ivory/70">
      <div className="page-px py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">
        <div>
          <p className="font-serif italic text-2xl text-ivory mb-3">Art of Essence</p>
          <p className="font-sans text-sm leading-relaxed">
            We believe in the transformative power of fragrances. Whether it
            is an everyday scent, a statement fragrance, or a limited-edition
            luxury blend, Art of Essence provides a scent for every occasion.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-4 md:mt-0 md:contents">
          {footerColumns.map((group) => (
          <div key={group.label}>
            <p className="font-sans text-xs uppercase tracking-[0.15em] text-champagne mb-4">
              {group.label}
            </p>
            <ul className="flex flex-col gap-3">
              {group.links?.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm hover:text-ivory transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          ))}
          <div>
          <p className="font-sans text-xs uppercase tracking-[0.15em] text-champagne mb-4">
            Get in Touch
          </p>
          <ul className="flex flex-col gap-3 font-sans text-sm">
            <li>
              <a
                href={contactInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-ivory transition-colors duration-300"
              >
                <MessageCircle size={14} strokeWidth={1.5} />
                {contactInfo.whatsapp}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-2 hover:text-ivory transition-colors duration-300"
              >
                <Mail size={14} strokeWidth={1.5} />
                {contactInfo.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={14} strokeWidth={1.5} />
              {contactInfo.address}
            </li>
          </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/15 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
        <p>&copy; {year} Art of Essence. All rights reserved.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-ivory transition-colors duration-300">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      </div>

      <p
        aria-hidden="true"
        className="select-none font-serif italic text-center text-ivory/10 leading-none -mb-[0.12em] text-[20vw] md:text-[14vw]"
      >
        Art of Essence
      </p>
    </footer>
  );
}
