import type { Metadata } from "next";
import type { Article } from "./articles";

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
// A preview should never advertise a different site's address to crawlers.
export const baseUrl = new URL(configuredUrl || "http://localhost:3000/");
if (
  !["http:", "https:"].includes(baseUrl.protocol) ||
  baseUrl.pathname !== "/" ||
  baseUrl.search ||
  baseUrl.hash ||
  baseUrl.username ||
  baseUrl.password
) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL harus berupa URL utama situs tanpa path, parameter, atau kredensial.",
  );
}
export const absoluteUrl = (path: string) => new URL(path, baseUrl).toString();
export const businessId = absoluteUrl("/#tani-jaya");
export const websiteId = absoluteUrl("/#website");

export function pageMeta(
  path: string,
  title: string,
  description: string,
  image = "petani",
  article = false,
): Metadata {
  const label = title.includes("Tani Jaya") ? title : title + " | Tani Jaya";
  const images = [{ url: absoluteUrl("/photos/" + image + ".webp"), alt: title }];
  return {
    title: label,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: article ? "article" : "website",
      locale: "id_ID",
      title: label,
      description,
      url: absoluteUrl(path),
      siteName: "Tani Jaya",
      images,
    },
    twitter: { card: "summary_large_image", title: label, description, images },
  };
}

export function videoSchema(video: NonNullable<Article["video"]>, description: string) {
  return {
    "@type": "VideoObject",
    name: video.title,
    description,
    thumbnailUrl: absoluteUrl("/video/" + video.file + ".jpg"),
    contentUrl: absoluteUrl("/video/" + video.file + ".mp4"),
    duration: "PT" + video.seconds + "S",
    uploadDate: "2026-12-17",
    inLanguage: "id-ID",
    publisher: { "@id": businessId },
  };
}
