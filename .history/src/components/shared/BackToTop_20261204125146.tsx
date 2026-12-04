"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollToPlugin);

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      if (!buttonRef.current) return;
      gsap.to(buttonRef.current, {
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 16,
        duration: 0.35,
        ease: "power2.out",
      });
    },
    { dependencies: [visible] }
  );

  const scrollToTop = () => {
    gsap.to(window, { duration: 1, scrollTo: 0, ease: "power2.inOut" });
  };

  return (
    <button
      ref={buttonRef}
      onClick={scrollToTop}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className="fixed bottom-6 right-[1.5rem] z-50 flex items-center justify-center w-12 h-12 rounded-full bg-espresso text-ivory shadow-lg ring-1 ring-ivory/20 hover:bg-black transition-colors duration-300 opacity-0 translate-y-4"
    >
      <ArrowUp size={20} strokeWidth={1.5} />
    </button>
  );
}
