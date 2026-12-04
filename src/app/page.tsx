import { Hero } from "@/components/home/Hero";
import { BrandMarquee } from "@/components/home/BrandMarquee";
import { SignatureCollection } from "@/components/home/SignatureCollection";
import { FeaturedHouse } from "@/components/home/FeaturedHouse";
import { ShopByFamily } from "@/components/home/ShopByFamily";
import { BrandStory } from "@/components/home/BrandStory";
import { DiscoverySets } from "@/components/home/DiscoverySets";
import { Testimonials } from "@/components/home/Testimonials";
import { Consultation } from "@/components/home/Consultation";
import { Newsletter } from "@/components/home/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <BrandMarquee />
      <SignatureCollection />
      <FeaturedHouse />
      <ShopByFamily />
      <BrandStory />
      <DiscoverySets />
      <Testimonials />
      <Consultation />
      <Newsletter />
    </main>
  );
}
