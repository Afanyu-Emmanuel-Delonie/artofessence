"use client";

import { navigation } from "@/data/navigation";

// TODO: wire up open/close state and real drawer UI
export function MobileMenu() {
  return (
    <nav className="md:hidden">
      <ul>
        {navigation.map((group) => (
          <li key={group.label}>{group.label}</li>
        ))}
      </ul>
    </nav>
  );
}
