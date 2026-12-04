import { Hero } from "@/components/home/Hero";
import { BrandMarquee } from "@/components/home/BrandMarquee";
import { SignatureCollection } from "@/components/home/SignatureCollection";
import { ShopByFamily } from "@/components/home/ShopByFamily";
import { BrandStory } from "@/components/home/BrandStory";
import { DiscoverySets } from "@/components/home/DiscoverySets";
import { Testimonials } from "@/components/home/Testimonials";
import { Consultation } from "@/components/home/Consultation";
import { FAQ } from "@/components/home/FAQ";

export default function Home() {
  return (
    <main>
      <Hero />
      <BrandMarquee />
      <SignatureCollection />
      <ShopByFamily />
      <DiscoverySets />
      <BrandStory />
      <Testimonials />
      <Consultation />
      <FAQ />
    </main>
  );
}
