import type { NavGroup } from "@/types";

export const navigation: NavGroup[] = [
  {
    label: "Shop",
    href: "/shop",
    type: "mega",
    columns: [
      {
        heading: "Designed For",
        links: [
          { label: "Women", href: "/shop?gender=women" },
          { label: "Men", href: "/shop?gender=men" },
          { label: "Unisex", href: "/shop?gender=unisex" },
          { label: "All Perfumes", href: "/shop" },
        ],
      },
      {
        heading: "Concentration",
        links: [
          { label: "Parfum", href: "/shop?concentration=parfum" },
          { label: "Eau de Parfum", href: "/shop?concentration=edp" },
          { label: "Eau de Toilette", href: "/shop?concentration=edt" },
          { label: "Cologne", href: "/shop?concentration=cologne" },
        ],
      },
      {
        heading: "Scent Family",
        links: [
          { label: "Ambery", href: "/shop?family=ambery" },
          { label: "Aromatic", href: "/shop?family=aromatic" },
          { label: "Chypré", href: "/shop?family=chypre" },
          { label: "Citrusy", href: "/shop?family=citrusy" },
          { label: "Fougère", href: "/shop?family=fougere" },
        ],
      },
      {
        heading: "More",
        links: [
          { label: "New Arrivals", href: "/shop?sort=new" },
          { label: "Body Rituals", href: "/shop?category=body-rituals" },
          { label: "Home", href: "/shop?category=home" },
          { label: "Gift Guide", href: "/discover/gift-guide" },
        ],
      },
    ],
    promo: {
      label: "New In",
      title: "The latest arrivals",
      image: "/images/editorial/xerjoff.jpg",
      href: "/shop?sort=new",
    },
  },
  {
    label: "Houses",
    href: "/houses",
    type: "houses",
  },
  {
    label: "Discover",
    type: "simple",
    links: [
      { label: "Discovery Sets", href: "/discover/discovery-sets" },
      { label: "Book a Consultation", href: "/discover/consultation" },
      { label: "Gift Guide", href: "/discover/gift-guide" },
    ],
  },
  { label: "The Boutique", href: "/boutique" },
];
