import Link from "next/link";

import { SectionHeading } from "@/components/shared/SectionHeading";

export function Consultation() {
  return (
    <section className="px-6 py-20">
      <SectionHeading label="Need Help?" title="Book a Scent Consultation" />
      <Link href="/discover/consultation">Book now</Link>
    </section>
  );
}
