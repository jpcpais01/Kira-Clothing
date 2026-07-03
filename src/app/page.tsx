import { Hero } from "@/components/home/hero";
import { TrustStrip } from "@/components/home/trust-strip";
import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedProducts } from "@/components/home/featured-products";
import { BrandStoryTeaser } from "@/components/home/brand-story-teaser";
import { Lookbook } from "@/components/home/lookbook";
import { BestSellers } from "@/components/home/best-sellers";
import { Testimonials } from "@/components/home/testimonials";
import { Newsletter } from "@/components/home/newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryGrid />
      <FeaturedProducts />
      <BrandStoryTeaser />
      <Lookbook />
      <BestSellers />
      <Testimonials />
      <Newsletter />
    </>
  );
}
