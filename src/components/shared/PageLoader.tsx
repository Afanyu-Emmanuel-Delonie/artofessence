"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function PageLoader() {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";

    const finish = () => {
      document.body.style.overflow = "";
      setDone(true);
    };

    if (reduced) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.4,
        delay: 0.2,
        onComplete: finish,
      });
      return;
    }

    const tl = gsap.timeline({ onComplete: finish });

    tl.set(lineRef.current, { scaleX: 0 })
      .set([markRef.current, wordRef.current], { opacity: 0, y: 12 })
      .to(markRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" })
      .to(lineRef.current, { scaleX: 1, duration: 0.6, ease: "power2.inOut" }, "-=0.2")
      .to(wordRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.2")
      .to({}, { duration: 0.4 })
      .to(lineRef.current, { scaleX: 0, duration: 0.4, ease: "power2.in" })
      .to(
        [markRef.current, wordRef.current],
        { opacity: 0, y: -10, duration: 0.4, ease: "power2.in" },
        "<"
      )
      .to(
        overlayRef.current,
        { opacity: 0, duration: 0.6, ease: "power2.inOut" },
        "-=0.1"
      );
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-espresso"
    >
      <div className="flex flex-col items-center gap-4">
        <div ref={markRef} className="w-20 md:w-24">
          <Image
            src="/logo/mark-white.png"
            alt=""
            width={600}
            height={311}
            priority
            className="w-full h-auto"
          />
        </div>
        <span
          ref={lineRef}
          className="h-px w-16 bg-bronze origin-center"
        />
        <p
          ref={wordRef}
          className="font-sans text-[10px] uppercase tracking-[0.4em] text-ivory/60"
        >
          Art of Essence
        </p>
      </div>
    </div>
  );
}
