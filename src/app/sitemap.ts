import type { MetadataRoute } from "next";

import { getProducts } from "@/lib/products";
import articles from "../../public/database/articles.json";

export const dynamic = "force-static";

const SITE_URL = "https://rezanikafarin1937.github.io/taj-sport";

type Article = {
  slug: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();

  const staticPages = [
    "/",
    "/products/",
    "/about/",
    "/gallery/",
    "/blog/",
    "/contact/",
  ];

  const pages: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${SITE_URL}${page}`,
  }));

  const articlePages: MetadataRoute.Sitemap = (
    articles as Article[]
  ).map((article) => ({
    url: `${SITE_URL}/blog/${article.slug}/`,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${SITE_URL}/products/${product.id}/`,
  }));

  return [...pages, ...articlePages, ...productPages];
}
