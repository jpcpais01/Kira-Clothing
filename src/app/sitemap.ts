import type { MetadataRoute } from "next";
import { products } from "@/lib/data/products";

const siteUrl = "https://kira-clothing.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/loja", "/sobre", "/contacto", "/termos", "/privacidade"].map(
    (route) => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date(),
    })
  );

  const productRoutes = products.map((product) => ({
    url: `${siteUrl}/loja/${product.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...productRoutes];
}
