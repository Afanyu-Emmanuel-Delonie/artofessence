"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, MessageCircle } from "lucide-react";

import { navigation } from "@/data/navigation";
import { contactInfo } from "@/data/footer";

export function MobileMenu({ scrolled }: { scrolled: boolean }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  return (
    <div className="md:hidden">
      <button
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className={`transition-colors duration-300 ${
          scrolled ? "text-espresso/70 hover:text-espresso" : "text-ivory/80 hover:text-ivory"
        }`}
      >
        <Menu size={22} strokeWidth={1.5} />
      </button>

      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-espresso/50" onClick={close} />

        {/* Panel */}
        <div
          className={`absolute left-0 top-8 h-[calc(100%-2rem)] w-full max-w-xs bg-white flex flex-col transition-transform duration-500 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between page-px py-6 border-b border-champagne/60">
            <span className="font-serif italic text-xl text-espresso">Menu</span>
            <button aria-label="Close menu" onClick={close} className="text-stone hover:text-espresso">
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto page-px py-6">
            <ul className="flex flex-col gap-1">
              {navigation.map((group) => (
                <li key={group.label}>
                  {group.href ? (
                    <Link
                      href={group.href}
                      onClick={(e) => {
                        e.preventDefault();
                        close();
                      }}
                      className="block py-3 font-sans text-sm uppercase tracking-[0.15em] text-espresso"
                    >
                      {group.label}
                    </Link>
                  ) : (
                    <>
                      <button
                        onClick={() =>
                          setExpanded(expanded === group.label ? null : group.label)
                        }
                        className="w-full flex items-center justify-between py-3 font-sans text-sm uppercase tracking-[0.15em] text-espresso"
                      >
                        {group.label}
                        <ChevronDown
                          size={16}
                          strokeWidth={1.5}
                          className={`transition-transform duration-300 ${
                            expanded === group.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {expanded === group.label && group.links && (
                        <ul className="flex flex-col pb-2 pl-4 border-l border-champagne/60">
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  close();
                                }}
                                className="block py-2 font-sans text-sm text-stone hover:text-espresso transition-colors duration-300"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="page-px py-6 border-t border-champagne/60">
            <a
              href={contactInfo.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-espresso text-ivory py-3 font-sans text-[11px] uppercase tracking-[0.2em] hover:bg-black transition-colors duration-300"
            >
              <MessageCircle size={16} strokeWidth={1.5} />
              Chat with an Expert
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
