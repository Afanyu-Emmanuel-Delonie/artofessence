import type { NavGroup } from "@/types";

export const footerColumns: NavGroup[] = [
  {
    label: "Products",
    links: [
      { label: "Perfumes Collection", href: "/shop" },
      { label: "Discovery Sets", href: "/discover/discovery-sets" },
      { label: "Houses", href: "/houses" },
    ],
  },
  {
    label: "Information",
    links: [
      { label: "Shipping & Delivery Policy", href: "/policies/shipping" },
      { label: "Refund / Return Policy", href: "/policies/refund" },
      { label: "Contact Information", href: "/policies/contact" },
      { label: "More About Us", href: "/boutique" },
    ],
  },
];

export const contactInfo = {
  whatsapp: "+250 790 020 222",
  whatsappHref: "https://wa.me/250790020222",
  email: "info@artofessenceltd.co",
  address: "KN 3 Avenue, Kigali, Rwanda",
};
