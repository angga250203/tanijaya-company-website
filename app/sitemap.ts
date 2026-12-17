import type { MetadataRoute } from "next";
import { crops, navigation } from "@/lib/content";
import { articles } from "@/lib/articles";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navigation.map(([, href]) => href),
    "/kontak/",
    ...articles.map((article) => "/blog/" + article.slug + "/"),
    ...crops.map((crop) => "/komoditas/" + crop.file + "/"),
  ].map((path) => ({ url: absoluteUrl(path) }));
}
