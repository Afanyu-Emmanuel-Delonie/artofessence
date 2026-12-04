import Link from "next/link";

import { houses } from "@/data/houses";

export default function HousesPage() {
  return (
    <main className="page-px py-20">
      <h1 className="font-serif text-3xl">Houses</h1>
      <ul>
        {houses.map((house) => (
          <li key={house.slug}>
            <Link href={`/houses/${house.slug}`}>{house.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
