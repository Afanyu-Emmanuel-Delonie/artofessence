import Link from "next/link";

import { SectionHeading } from "@/components/shared/SectionHeading";

export function DiscoverySets() {
  return (
    <section className="px-6 py-20">
      <SectionHeading label="Not Sure Yet?" title="Discovery Sets" />
      <Link href="/discover/discovery-sets">Explore discovery sets</Link>
    </section>
  );
}
