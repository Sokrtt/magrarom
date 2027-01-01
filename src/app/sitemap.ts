import type { MetadataRoute } from "next";
import { site } from "@/data";
import { origin, publicPaths } from "@/data/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, news] = await Promise.all([site.getProductSlugs(), site.getNews()]);
  return [
    ...publicPaths,
    ...products.map(slug => "/catalog/" + slug),
    ...news.map(article => "/news/" + article.slug),
  ].map(path => ({ url: origin + path }));
}
