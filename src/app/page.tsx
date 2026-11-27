import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { ShopByScent } from "@/components/home/shop-by-scent";
import { NewArrivals } from "@/components/home/new-arrivals";
import { FeaturedProducts } from "@/components/home/featured-products";
import { BrandStory } from "@/components/home/brand-story";
import { HowWeMake } from "@/components/home/how-we-make";
import { Benefits } from "@/components/home/benefits";
import { InstagramSection } from "@/components/home/instagram-section";

/* No customer-reviews section on purpose: no review data exists, and none is invented. */
export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <ShopByScent />
      <NewArrivals />
      <FeaturedProducts />
      <HowWeMake />
      <BrandStory />
      <Benefits />
      <InstagramSection />
    </>
  );
}
