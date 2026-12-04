"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";

// TODO: wire up email submission
export function Newsletter() {
  return (
    <section className="page-px py-20">
      <SectionHeading label="Stay in Touch" title="Join the List" />
      <form>
        <input type="email" placeholder="Email address" />
        <button type="submit">Subscribe</button>
      </form>
    </section>
  );
}
