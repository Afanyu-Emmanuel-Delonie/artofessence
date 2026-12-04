export type Gender = "men" | "women" | "unisex";

export type Concentration = "edt" | "edp" | "parfum" | "extrait";

export interface ProductSize {
  ml: number;
  price: number;
}

export interface Product {
  id: string;
  handle: string;
  name: string;
  houseSlug: string;
  gender: Gender;
  concentration: Concentration;
  scentFamilySlug: string;
  sizes: ProductSize[];
  images: string[];
  description?: string;
  featured?: boolean;
}

export interface House {
  slug: string;
  name: string;
  logo: string;
  country?: string;
  founded?: number;
  story: string;
  featuredImage?: string;
  signatures?: string[];
  featured?: boolean;
}

export interface DiscoverySet {
  slug: string;
  name: string;
  image: string;
  size: string;
  contents: string[];
  price: number;
}

export interface ScentFamily {
  slug: string;
  name: string;
  description: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
  location?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavColumn {
  heading: string;
  links: NavLink[];
}

export interface NavPromo {
  label: string;
  title: string;
  image: string;
  href: string;
}

export interface NavGroup {
  label: string;
  href?: string;
  type?: "simple" | "mega" | "houses";
  links?: NavLink[];
  columns?: NavColumn[];
  promo?: NavPromo;
}
