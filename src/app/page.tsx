import { Hero } from "@/components/home/hero";
import { NewArrivals } from "@/components/home/new-arrivals";
import { Ribbon } from "@/components/home/ribbon";
import { CollectionGrid } from "@/components/home/collection-grid";
import { FeaturedProducts } from "@/components/home/featured-products";
import { BrandStory } from "@/components/home/brand-story";
import { FeaturedExperience } from "@/components/home/featured-experience";
import { LifestyleGallery } from "@/components/home/lifestyle-gallery";
import { InstagramSection } from "@/components/home/instagram-section";

/* No customer-reviews section on purpose: no review data exists, and none is invented. */
export default function Home() {
  return (
    <>
      <Hero />
      <NewArrivals />
      <CollectionGrid />
      <Ribbon />
      <FeaturedProducts />
      <BrandStory />
      <FeaturedExperience />
      <LifestyleGallery />
      <InstagramSection />
    </>
  );
}
