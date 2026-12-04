import type { NavGroup } from "@/types";

export const navigation: NavGroup[] = [
  { label: "Shop", href: "/shop" },
  { label: "Houses", href: "/houses" },
  {
    label: "Discover",
    links: [
      { label: "Consultation", href: "/discover/consultation" },
      { label: "Discovery Sets", href: "/discover/discovery-sets" },
      { label: "Gift Guide", href: "/discover/gift-guide" },
    ],
  },
  { label: "The Boutique", href: "/boutique" },
];
